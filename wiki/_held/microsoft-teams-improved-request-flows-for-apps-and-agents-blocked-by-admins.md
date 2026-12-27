---
title: "Microsoft Teams: guided requests for blocked apps and agents, with admin review in the Teams admin center"
slug: "microsoft-teams-improved-request-flows-for-apps-and-agents-blocked-by-admins"
roadmapId: 565424
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams users get a guided flow to ask for blocked apps and agents and are told when their request changes; admins review requests in the Teams admin center. Decide who triages requests and whether to set the channel alert."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac","Web"]
targetDate: "July CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Part of Microsoft Teams, which Microsoft says can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU. No licence, price or meter specific to the request flow is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","app-management","agents","third-party-apps","admin-controls","microsoft-graph","monitoring"]
sources:
  - title: "View and manage user requests"
    url: "https://learn.microsoft.com/microsoftteams/user-requests-approve-apps"
    kind: "learn"
  - title: "Overview of agent and app management and governance in Teams admin center"
    url: "https://learn.microsoft.com/microsoftteams/manage-apps"
    kind: "learn"
  - title: "Microsoft Teams monitoring and alerting"
    url: "https://learn.microsoft.com/microsoftteams/alerts/teams-admin-alerts"
    kind: "learn"
  - title: "Update teamsAppSettings"
    url: "https://learn.microsoft.com/graph/api/teamsappsettings-update?view=graph-rest-1.0"
    kind: "learn"
  - title: "teamsAppSettings resource type"
    url: "https://learn.microsoft.com/graph/api/resources/teamsappsettings?view=graph-rest-1.0"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Microsoft 365 Roadmap: Microsoft Teams: Improved request flows for apps and agents blocked by admins"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=565424"
    kind: "roadmap"
  - title: "Whether an individual app or agent is allowed or blocked for the organisation (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    kind: "learn"
videos: []
related: ["app-management","microsoft-teams-m365-admin-centers-manage-teams-apps-that-work-on-outlook-and-m365-app","microsoft-teams-organization-evaluation-score-for-apps-and-agents","microsoft-teams-manage-built-in-teams-agents-in-the-teams-admin-center"]
controls:
  - governs: "Whether users can request access to Teams apps that are not available to them"
    scope: "tenant"
    ui: null
    api:
      kind: "graph"
      call: "PATCH /v1.0/teamwork/teamsAppSettings"
      docs: "https://learn.microsoft.com/graph/api/teamsappsettings-update?view=graph-rest-1.0"
    note: "The request body sets allowUserRequestsForAppAccess. Delegated permission TeamworkAppSettings.ReadWrite.All; application permissions not supported."
  - governs: "Whether an individual app or agent is allowed or blocked for the organisation"
    scope: "app"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > app > Allow or Block"
      docs: "https://learn.microsoft.com/microsoftteams/manage-apps"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app-id> -IsBlocked <Boolean>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "An approved app that remains blocked cannot be used. Approve and unblock can approve the request and unblock the app in one action."
  - governs: "Custom message on blocked apps and redirection of requests to an organisation's own URL"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > Org-wide app settings > User requests configuration > Redirect requests to external link"
      docs: "https://learn.microsoft.com/microsoftteams/user-requests-approve-apps"
    api: null
    note: "The message field (300 characters) and the Redirect requests to external link toggle are set here."
  - governs: "Teams channel alert when a user requests an app"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Notifications & alerts > Rules > Requests to use an app"
      docs: "https://learn.microsoft.com/microsoftteams/user-requests-approve-apps"
    api: null
    note: "Configuring alert rules needs a Teams service admin. Alerts are documented for commercial and GCC clouds only."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-30"
roadmapModified: "2026-07-01T23:03:18"
changes:
  - date: "2026-11-29"
    note: "New briefing: the redesigned request flow for blocked Teams apps and agents, with the Graph request switch, the custom message and redirect, and the channel alert rule."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 65 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected the Allow or Block row's note and the controls notes: Approve and unblock can approve a request and unblock the app in one action; an approved app that remains blocked cannot be used."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 64 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected per the independent check: removed the unsupported Integrated apps approval sentence and the 'dead end' claim, extended the redirect path to its toggle, and dropped two checklist steps that had no control row."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 62 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 70 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 65 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 3
verification:
  status: "held"
  date: "2026-12-27"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 65
  confirmed: 63
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "de2e63226958dbbc8a3865b2f24dfab0"
---

## What's changing

Microsoft is reworking how Teams users ask an administrator for an app or agent that the organisation has blocked. The roadmap item describes a guided, end-to-end request experience in Teams, notifications to the user when their request is updated, a simpler review experience in the Teams admin center, and a new capability to make administrators aware of new requests so they do not stall.

Microsoft Learn's page [View and manage user requests](https://learn.microsoft.com/microsoftteams/user-requests-approve-apps) documents the request flow as it stands. Users can see blocked apps in the Teams store and request approval; the request is sent to the Teams admin center, where admins approve or deny it. Requests appear on the dashboard's **Review user app requests** widget, the **Most requested apps** card, the **All apps** table filtered to **Apps requests**, and each app's **User requests** tab. The page does not say which of these parts are new with this roadmap item, and Microsoft has not stated whether the redesigned flow needs any admin action to appear.

For a blocked app, approving is not enough: the admin also has to unblock it. The approval dialog offers **Approve and unblock** or **Approve and keep blocked**; with the second, user notifications are held until the app is unblocked. Users are notified in Teams when a request is approved, and told when it is dismissed. After a denial, users can request the same app again after a few hours.

The roadmap item lists the change as Rolling out, for General Availability, with a target of July CY2026, on desktop, Mac and web in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

This makes the request queue more visible to users and administrators. Expect more requests once users are guided through asking and are told the outcome, and expect users to chase requests that sit unanswered. If nobody owns the queue, the roadmap's own goal of requests not stalling is not met and users look for workarounds.

The approval screen is also an access-control screen. **Approve for the organization** sets the app's availability to **Everyone**, and **Approve** for all requests sets it to **Select users and groups**, so a quick decision in the request queue changes who can use the app. Microsoft has not stated what happens on arrival in a tenant where nobody acts.

## Risk assessment

**Data exposure**
- The **User requests** tab lists the names and email addresses of all requesters for an app, and the channel alert posts the app's name and request count to the chosen Teams channel. Pick a channel whose members may see which apps colleagues are asking for.
- **Approve and unblock** makes a blocked app usable by the requester in one step, so the request queue is where an app's data access gets decided; review the app as you would any allow decision before approving.

**Security & identity**
- No new identity or sign-in behaviour is described. Approval is an admin action in the Teams admin center, which needs a Teams Administrator role.

**Autonomy & actions**
- Nothing is unblocked automatically: Microsoft's page says an approved app that stays blocked cannot be used. The risk is a one-step widening of availability through **Approve for the organization** or **Approve and unblock**.

**Change & support**
- Requests land in the Teams admin center unless **Redirect requests to external link** sends them to your own URL. Expect the request volume and the number of follow-ups to rise.
- The request feature is documented as not supported in GCC, GCC High and DoD tenants, or for custom apps, so users of custom apps still need another route.

## Cost and licensing

- **Licence:** the request flow is part of Microsoft Teams. The [Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) says Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU. No licence specific to the request flow is published.
- **Meter:** none is documented for this feature at the time of writing (November 2026).
- **Indirect costs:** admin time to triage the queue, a monitored Teams channel for alerts, and communication to users about how requests are decided.
- **Not yet published:** any change to licensing for the new admin awareness capability named in the roadmap item.

## Scope

- **Users:** Teams users who find a blocked app or agent in the Teams store. Microsoft's management overview says users can ask for agents and apps that are not available to them.
- **Out of scope:** the request page says the feature is not supported in GCC, GCC High and DoD tenants, and not for custom apps.
- **Roles:** using the Teams admin center needs a Teams Administrator role; configuring alert rules needs a Teams service admin.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap item lists. Teams admin center alerts are documented as available only in commercial and GCC clouds.
- **Platforms:** Desktop, Mac and Web.
- **Rollout:** Rolling out; target July CY2026.

## Governance guidance

### Before rollout
- Decide whether users should request inside Teams or through your own process, and if the latter, turn on **Redirect requests to external link** under **User requests configuration** in **Org-wide app settings**.
- Write the custom message users see on blocked apps (up to 300 characters) to say who reviews requests and how long a decision takes.
- Decide whether users may request apps at all; if not, set **allowUserRequestsForAppAccess** to false with the Microsoft Graph teamsAppSettings update operation.
- Name a Teams Administrator who owns the request queue and agree who may use **Approve for the organization**.

### At rollout
- Set up the **Requests to use an app** rule under **Notifications & alerts** > **Rules** to post new requests to a monitored Teams channel; a Teams service admin configures it.
- Tell users that an approved app may still need unblocking and that a denied request can be resubmitted after a few hours.

### After rollout
- Unblock an approved app with **Allow** on the **Manage apps** page, or with Update-M365TeamsApp, so requesters are not left with an approval they cannot use.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can request access to Teams apps that are not available to them</strong><br><small>Tenant</small><br><small class="controls__note">The request body sets allowUserRequestsForAppAccess. Delegated permission TeamworkAppSettings.ReadWrite.All; application permissions not supported.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/teamwork/teamsAppSettings</code> <a href="https://learn.microsoft.com/graph/api/teamsappsettings-update?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether an individual app or agent is allowed or blocked for the organisation</strong><br><small>App</small><br><small class="controls__note">An approved app that remains blocked cannot be used. Approve and unblock can approve the request and unblock the app in one action.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Allow or Block <a href="https://learn.microsoft.com/microsoftteams/manage-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app-id&gt; -IsBlocked &lt;Boolean&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Custom message on blocked apps and redirection of requests to an organisation's own URL</strong><br><small>Tenant</small><br><small class="controls__note">The message field (300 characters) and the Redirect requests to external link toggle are set here.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › Org-wide app settings › User requests configuration › Redirect requests to external link <a href="https://learn.microsoft.com/microsoftteams/user-requests-approve-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Teams channel alert when a user requests an app</strong><br><small>Tenant</small><br><small class="controls__note">Configuring alert rules needs a Teams service admin. Alerts are documented for commercial and GCC clouds only.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Notifications &amp; alerts › Rules › Requests to use an app <a href="https://learn.microsoft.com/microsoftteams/user-requests-approve-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Approving a request and unblocking an app are separate decisions: an approved app that remains blocked cannot be used, and **Approve and unblock** can approve the request and unblock the app in one action. The Graph switch for user requests is a tenant-wide setting; its update operation takes delegated permissions only (TeamworkAppSettings.ReadWrite.All), with application permissions not supported. The Teams admin center needs a Teams Administrator role, and alert rules need a Teams service admin. The custom message and redirect apply to every blocked app in the store.

## Open questions

- Does the redesigned request flow reach users automatically, or does any setting gate it? Watch Message center and the [user requests page](https://learn.microsoft.com/microsoftteams/user-requests-approve-apps).
- What is the "new capability to increase admin awareness of new requests": the existing **Requests to use an app** channel rule, or something new such as email or Microsoft 365 admin center notifications?
- Can users request built-in Teams agents, which are managed on the **Built-in Teams agents** page rather than **Manage apps**?
- Is there an admin centre switch matching Graph's **allowUserRequestsForAppAccess**, and what is its default?
- Will requests and approvals be recorded in the audit log, so approvals can be reviewed later?

<!-- rationale
risk: Low. A request changes nothing by itself: an app stays blocked until an admin approves and unblocks it, so the exposure is an approval that widens availability in one step.
cost: Low. The flow is part of Microsoft Teams; no separate licence or charge for it is published. The cost is admin time to triage requests.
impact: Medium. Users who meet a blocked app or agent see the new request flow, and Teams administrators get a request queue to work through.
-->

<!-- verifier-findings (2026-12-27, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance guidance: After rollout / applicability: Unblocking an approved app through Allow in Teams admin center or Update-M365TeamsApp is sufficient to leave requesters with an app they can use. | Found: If your organization isn't migrated to unified app management, allow or block the agent or app in Teams admin center and under the Integrated apps page in Microsoft 365 admin center. | Fix: Append to the After rollout unblocking bullet: 'Until your tenant is migrated to unified app management, keep the app's allow/block settings synchronized in Teams admin center and Microsoft 365 admin center > Integrated apps; changing the Teams setting alone is not sufficient.' Cite https://learn.microsoft.com/microsoftteams/manage-apps. | Source: https://learn.microsoft.com/microsoftteams/manage-apps
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].ui; Governance controls table; Governance guidance: Before rollout / admin-path: The redirect control is at Teams apps > Manage apps > Org-wide app settings > User requests configuration > Redirect requests to external link. | Found: go to Teams apps > Manage apps. At the upper-right corner, select Org-wide app settings. enter a text message in text field under User requests configuration. Turn on the Redirect requests to external link toggle. | Fix: Keep the route supported by the request page and add to controls[2].note: 'The management overview places Org-wide app settings under Actions on Manage apps.' This alternative is documented at https://learn.microsoft.com/microsoftteams/manage-apps, already cited; carry the note into the rendered table. | Source: https://learn.microsoft.com/microsoftteams/user-requests-approve-apps
- [contradicted, minor] Governance guidance: Before rollout; Governance controls / consistency: The checklist asks administrators to agree who may use Approve for the organization, but the controls table has no row for request approval or its organization-wide availability choice. | Found: Name a Teams Administrator who owns the request queue and agree who may use Approve for the organization. Table rows cover the request switch, Allow or Block, custom message/redirect, and channel alerts. | Fix: Replace that checklist bullet with 'Name a Teams Administrator who owns the request queue.' Do not add a control row.
-->
