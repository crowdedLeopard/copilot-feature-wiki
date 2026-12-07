---
title: "Microsoft Teams: app and agent ratings shown on shared link previews"
slug: "microsoft-teams-app-ratings-will-be-available-in-the-unfurled-links"
roadmapId: 483254
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Links to Teams apps and agents shared in Teams will show the app's user rating in the link preview. Microsoft has not stated a default; admins should check which apps are available to whom before users act on ratings."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac","Web"]
targetDate: "May CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Part of Microsoft Teams, with no separate licence published for ratings on link previews. Since April 1, 2024, new Enterprise customers who want Teams with an E1/E3/E5 suite buy a no-Teams suite plus Microsoft Teams Enterprise or Microsoft Teams EEA."
audiences: ["m365-admin","change-adoption","security"]
tags: ["teams","app-management","agents","third-party-apps","cloud-policy","connected-experiences"]
sources:
  - title: "Microsoft 365 Roadmap 483254"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=483254"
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
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Assign Teams add-on licenses to users"
    url: "https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/assign-teams-add-on-licenses"
    kind: "learn"
  - title: "Whether an individual app or agent is allowed or blocked for the organisation (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    kind: "learn"
videos: []
related: ["microsoft-teams-users-can-view-app-ratings-before-installing-apps-or-agents","app-management"]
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
    note: "Teams Administrator role. Decides whether users can add an app whose link they see."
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
    note: "Changes take up to 24 hours to apply, and in rare cases up to six days to reach the client."
  - governs: "Whether users may use optional connected experiences, which in Teams include app ratings and app link previews"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > Policy configurations > Create > Choose the scope > Configure Settings > Allow the use of additional optional connected experiences in Office"
      docs: "https://learn.microsoft.com/microsoftteams/privacy/teams-privacy-oce-overview"
    api: null
    note: "Same setting governs optional connected experiences in Word, Excel and PowerPoint. Its effect on ratings in link previews is not yet documented."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2025-05-21T23:15:06"
changes:
  - date: "2026-12-07"
    note: "New briefing: app and agent ratings on shared link previews in Teams, with the app availability and Cloud Policy controls that govern what users can add."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 47 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-07"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 47
  confirmed: 45
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "036699f5aa65f6289a77cbfeb2046ca3"
---

## What's changing

Microsoft Teams plans to show an app's user rating on the preview card that appears when someone shares a link to a Teams app or agent (the "unfurled" link). The roadmap item says this is so that users who rely on ratings can evaluate apps before installing them. Microsoft Learn does not describe ratings on link previews yet, so what follows about their behaviour is the roadmap's description, set beside what Learn says about existing Teams app ratings and app link previews.

Microsoft's [Teams privacy page](https://learn.microsoft.com/microsoftteams/privacy/teams-privacy-oce-overview) describes a Teams app link previews service that generates a preview snippet of the app's adaptive card when a user sends a URL that maps to the app in the Teams store, and says tenant admin and user settings for apps would be honored. The same page says app ratings are powered by Microsoft AppSource, that users can rate only apps they have installed and that are publicly available from Microsoft or other companies, and that all Teams users can view ratings on the app's details page. Users rate apps from one to five stars, and Microsoft's [developer documentation](https://learn.microsoft.com/microsoftteams/platform/concepts/deploy-and-publish/appsource/post-publish/overview) says ratings and reviews aren't available for custom apps built for your organisation, so expect links to your own custom apps to carry no rating.

The roadmap item lists the change as **Rolling out**, with a target of May CY2025, for General Availability and Targeted Release, on Desktop, Mac and Web, in the Worldwide (Standard Multi-Tenant) cloud. Microsoft has not stated whether ratings appear on link previews without admin action.

## Why it matters

The rating puts a public score beside an app link in ordinary conversation, so a colleague's share and a high star count can carry more weight with users than your own review of the app. The score comes from Teams users' ratings powered by Microsoft AppSource, not from your organisation's assessment, and users may read it as an endorsement. Because the privacy page says tenant admin settings for apps are honoured by the link previews service, what a user can actually add is still decided by the Allow or Block status and availability you already set: where a third-party app is available to everyone, a well-rated shared link becomes a short route to installing it.

Microsoft has not stated what happens on arrival. No source says existing app settings change, so the work is to check third-party app availability before ratings make those apps more persuasive, and to tell users what a rating does and does not mean.

## Risk assessment

**Data exposure**
- The rating is store information that all Teams users can already view on an app's details page, not your organisation's data.
- If the URLP setting is turned on, the Teams app link previews service makes a request to the service URL as the user is typing to unfurl a card preview. Cloud Policy's **Allow the use of additional optional connected experiences in Office** setting gives or restricts optional connected experiences in Teams, which the privacy page lists as including app ratings and app link previews; its effect on ratings shown in link previews is not yet documented.

**Security & identity**
- A rating is a user score, not a security signal. Each app's details page in the Teams admin center has a **Security and Compliance** tab that displays its certification status and publisher attestation, which is the place to judge an app before widening its availability.

**Autonomy & actions**
- Nothing acts on its own: the roadmap describes ratings as information for users deciding whether to install an app or agent.

**Change & support**
- Users can request, from within the Teams client, that admins allow apps and agents that aren't available to them, so a well-rated app shared in chat may bring more requests.
- Custom apps built for your organisation have no ratings, so expect questions about why in-house apps look unrated beside store apps.

## Cost and licensing

**Licence.** Ratings on link previews are part of Microsoft Teams, and Microsoft publishes no separate licence for them. Under [Assign Teams add-on licenses](https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/assign-teams-add-on-licenses), new Enterprise customers since April 1, 2024 who want both Teams and an E1/E3/E5 suite buy two SKUs: an E1/E3/E5 (no Teams) suite and a Teams standalone licence (Microsoft Teams Enterprise or Microsoft Teams EEA). Customers whose suites included Teams before that date can continue to use and renew them.

**Meter.** No meter is documented for this feature at the time of writing (December 2026).

**Indirect costs.** Admin time to review third-party app availability, answer user requests for apps that aren't available, and brief users on what ratings mean.

## Scope

- **Who sees it:** users who share or receive links to Teams apps and agents, per the roadmap item.
- **Apps with ratings:** apps publicly available from Microsoft or other companies; ratings and reviews aren't available for custom apps built for your organisation.
- **Platforms:** Desktop, Mac and Web, per the roadmap item.
- **Cloud:** Worldwide (Standard Multi-Tenant).
- **Release:** General Availability and Targeted Release; status Rolling out, target May CY2025.
- **Roles:** using the Teams admin center requires the Teams Administrator role; Microsoft says some higher-privilege roles can also do app governance tasks but recommends the lower-privilege role.

## Governance guidance

### Before rollout
- Export the agent and app catalogue as CSV from the Manage apps page in the Teams admin center and list the third-party apps available to everyone, since these are the ones a well-rated shared link can lead users to install.
- Narrow availability for any app that should not be open to everyone, using **Edit availability** or `Update-M365TeamsApp -AppAssignmentType` (see the controls table).
- Decide whether to restrict optional connected experiences with Cloud Policy, bearing in mind the same setting governs optional connected experiences in Word, Excel and PowerPoint, and its effect on ratings in link previews is not yet documented.

### At rollout
- Tell users that a star rating reflects other Teams users' ratings through AppSource, not approval by your organisation, and that in-house custom apps carry no rating.
- Point users to the in-client request for apps that aren't available to them, so demand reaches the Teams admin center.

### After rollout
- Review user requests for apps that aren't available and decide them against each app's **Security and Compliance** tab, not its rating.
- Check the Teams app usage report for third-party apps whose use grows, and confirm their availability is intended.
- Allow up to 24 hours, and in rare cases up to six days, for availability changes to reach clients before judging whether they took effect.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether an individual app or agent is allowed or blocked for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Teams Administrator role. Decides whether users can add an app whose link they see.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Allow or Block <a href="https://learn.microsoft.com/microsoftteams/manage-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app-id&gt; -IsBlocked &lt;Boolean&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users and groups can use each app or agent (Everyone, Specific users or groups, No one)</strong><br><small>App</small><br><small class="controls__note">Changes take up to 24 hours to apply, and in rare cases up to six days to reach the client.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Users and groups › Select to manage who this app is installed for or available to in your organization › Availability › Edit availability › Available to <a href="https://learn.microsoft.com/microsoftteams/app-centric-management" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app id&gt; -AppAssignmentType Everyone</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users may use optional connected experiences, which in Teams include app ratings and app link previews</strong><br><small>Group</small><br><small class="controls__note">Same setting governs optional connected experiences in Word, Excel and PowerPoint. Its effect on ratings in link previews is not yet documented.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › Policy configurations › Create › Choose the scope › Configure Settings › Allow the use of additional optional connected experiences in Office <a href="https://learn.microsoft.com/microsoftteams/privacy/teams-privacy-oce-overview" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Allow or Block and availability decide whether a user can add an app a rating draws them to; the privacy page says tenant admin and user settings for apps would be honored by the Teams app link previews service. To block all third-party agents and apps at once, the manage-apps page says to open **Org-wide app settings** on the Manage apps page and disallow the use of third-party apps. Managing apps in the Teams admin center needs the Teams Administrator role. The Cloud Policy setting lives in the Microsoft 365 Apps admin center, not the Teams admin center. Microsoft Learn documents no Teams admin center setting specifically for ratings on link previews at the time of writing (December 2026).

## Open questions

- Do ratings appear on app and agent link previews without admin action? Watch Message center and the Teams app management pages on Microsoft Learn.
- Does the Cloud Policy optional connected experiences setting hide ratings on link previews, as it governs app ratings and app link previews elsewhere in Teams? Watch the Teams privacy page.
- Where do ratings for agents come from, given that the privacy page describes AppSource-powered ratings for Teams apps?
- Does a link preview show the rating to a user for whom the app is blocked or not available?

<!-- rationale
risk: Low. The preview adds a public store rating to a shared link; whether a user can add the app is still decided by the Allow or Block status and availability set in the Teams admin center.
cost: Low. Microsoft publishes no separate licence or meter for ratings on link previews; the cost is admin time to review third-party app availability and brief users.
impact: Medium. Seen by users who share or receive links to apps and agents in Teams on Desktop, Mac and Web, which is a recurring but not everyday moment for most people.
-->

<!-- verifier-findings (2026-12-07, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters; controls[0].note; Governance controls; rationale: risk / applicability: What users can add is decided by the Allow or Block status and availability set in the Teams admin center, without a migration qualification. | Found: If your organization isn't migrated to unified app management, allow apps and Copilot agents in Teams admin center and under the Integrated apps page in Microsoft 365 admin center. | Fix: Qualify the app-access guidance and control notes: 'Until your organisation migrates to unified app management, allow apps and Copilot agents in both the Teams admin center and Integrated apps in the Microsoft 365 admin center; after migration, either admin center can be used.' This requirement is documented at https://learn.microsoft.com/microsoftteams/app-centric-management#add-or-modify-app-availability-for-users. | Source: https://learn.microsoft.com/microsoftteams/app-centric-management
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].note; Risk assessment: Data exposure; Governance guidance; Open questions / absence: Microsoft has not documented the specific effect of the optional connected experiences policy on ratings displayed inside link previews. | Found: Searched: "Teams" "ratings" "link previews" "policy". Opened https://learn.microsoft.com/microsoftteams/privacy/teams-privacy-oce-overview; it puts both services under optional connected experiences but does not describe this combined display. | Fix: Replace the repeated caveat and the corresponding Cloud Policy open question with the documented reach: 'The setting governs availability of optional connected experiences in Teams, including app ratings and app link previews.' Keep the note that the same setting affects Word, Excel and PowerPoint. Source: https://learn.microsoft.com/microsoftteams/privacy/teams-privacy-oce-overview.
- [supported, minor] Governance controls / applicability: The manage-apps page says disallowing third-party apps in Org-wide app settings blocks all third-party agents and apps at once. | Found: To block all third-party agents and apps, open the Org-wide app settings on the Manage apps page and disallow the use of third-party apps. | Fix: Replace the blanket block-all sentence with: 'On Manage apps, select Actions > Org-wide app settings to manage default third-party app availability. The app centric management page says org-wide settings apply to new apps and existing apps whose availability has not been actively managed; app-level settings stay intact.' Cite https://learn.microsoft.com/microsoftteams/app-centric-management#default-settings-for-app-availability, which qualifies the broader wording on manage-apps. | Source: https://learn.microsoft.com/microsoftteams/manage-apps
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: The checklist asks the reader to check the Teams app usage report, but the controls table has no reporting row. | Found: Check the Teams app usage report for third-party apps whose use grows, and confirm their availability is intended. ... The controls table lists app status, app availability and optional connected experiences, not usage reporting. | Fix: Remove the After rollout bullet 'Check the Teams app usage report for third-party apps whose use grows, and confirm their availability is intended.' It names a monitoring control that has no row in the controls table.
-->
