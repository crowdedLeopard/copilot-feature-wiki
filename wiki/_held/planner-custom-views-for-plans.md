---
title: "Planner: save custom views of a plan on the web"
slug: "planner-custom-views-for-plans"
roadmapId: 576275
topic: "modern-work"
products: ["Planner"]
summary: "Planner on the web is to let users save a plan's filters, sorting and grouping as a custom view and reuse it. Planned for December CY2026; no admin setting is documented for it, so admins mainly need to tell Planner users."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "December CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "unknown"
  notes: "Planner is included with several Microsoft 365 and Office 365 plans, and Microsoft says Planner capabilities depend on each user's licence. Which licences include custom views is not yet published."
audiences: ["m365-admin","service-owner","change-adoption","end-user"]
tags: ["planner","views","user-experience","licensing","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap: Planner: Custom Views for plans"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=576275"
    kind: "roadmap"
  - title: "Microsoft Planner for admins"
    url: "https://learn.microsoft.com/planner/planner-for-admins"
    kind: "learn"
  - title: "Microsoft Planner service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description"
    kind: "learn"
  - title: "Frequently asked questions for admins about Microsoft Planner"
    url: "https://learn.microsoft.com/planner/faq-for-planner-admins"
    kind: "learn"
  - title: "Prerequisites for making Planner changes in Windows PowerShell"
    url: "https://learn.microsoft.com/planner/prerequisites-for-powershell"
    kind: "learn"
  - title: "Whether Planner is available to the organisation at all (coarse alternative, not specific to custom views) (PowerShell)"
    url: "https://learn.microsoft.com/planner/disable-planner"
    kind: "learn"
videos: []
related: ["planner-save-ai-generated-filters-in-planner-agent-chat","planner-capacity-view","planner-local-custom-fields-columns","licensing"]
controls:
  - governs: "Whether custom views can be used in Planner, separately from Planner itself"
    scope: "tenant"
    ui: null
    api: null
    note: "Not documented at the time of writing (December 2026)."
  - governs: "Whether Planner is available to the organisation at all (coarse alternative, not specific to custom views)"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-PlannerConfiguration -IsPlannerAllowed $false"
      docs: "https://learn.microsoft.com/planner/disable-planner"
    note: "Global admin; Planner Tenant Admin PowerShell commands. Applies to basic plans in the Planner app in Teams and Web; premium plans are covered elsewhere."
confidence: "low"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-10-23T21:59:27"
changes:
  - date: "2026-12-05"
    note: "New briefing: planned custom views for Planner plans on the web, with licensing and the available Planner controls."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 39 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-05"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 39
  confirmed: 37
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "90c2fd7f674c8e81540bee01c852bc6d"
---

## What's changing

Microsoft plans to let Planner users save a custom view of a plan and return to it later, without re-applying filters, sorting, grouping and other view settings each time. The roadmap item says a team can reuse saved views for triage, prioritisation and work tracking.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. Microsoft has not said whether a saved view is personal or visible to everyone in the plan, how many views a plan can hold, or which plan types (basic, premium or unified) support it. Microsoft has not stated whether the feature is on for users when it arrives.

The roadmap item (576275) is **In development**, with a target of **December CY2026** for General Availability on the **Web** platform, in Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD.

## Why it matters

For most tenants this is a usability change for people who manage plans, not a governance event. It saves repeated set-up of filters and groupings, and teams that agree on shared views for triage meetings can expect fewer "which filter are you using?" questions. Microsoft has not stated what happens on arrival, and no source says existing plans or views change.

The point to watch is licensing. Microsoft's Planner documentation says what each user can do depends on their assigned licence, and the service description does not yet list custom views. Until Microsoft publishes the entitlement, plan for questions from users who cannot find the option, which is a helpdesk and expectation issue rather than a risk.

## Risk assessment

**Data exposure**
- No change described: the roadmap item covers saving how a plan is displayed, not new access to tasks. Whether a view saved by one person can be opened by other plan members is not yet documented, so confirm that before teams rely on shared views.

**Security & identity**
- No change described: nothing in the roadmap item mentions permissions, sign-in or sharing outside the plan.

**Autonomy & actions**
- No change: saved views apply filters and sorting the user chooses; the roadmap describes no automated action.

**Change & support**
- Users may ask why the option is missing if custom views depend on a licence they do not hold. Planner capabilities already vary by licence, so prepare the helpdesk once Microsoft publishes the entitlement.
- Microsoft Learn documents no tenant or per-user setting for custom views at the time of writing (December 2026); the only documented off switch is the organisation-wide Planner switch, which turns Planner off entirely.

## Cost and licensing

- **Licence.** The [Microsoft Planner for admins](https://learn.microsoft.com/planner/planner-for-admins) page lists Microsoft 365 and Office 365 plans that include Planner, and says the capabilities available to users depend on their assigned licences (Microsoft 365, Planner Plan 1, Planner and Project Plan 3, Microsoft Copilot).
- **This feature.** The [Microsoft Planner service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description) lists "Views (Grid, Board, Calendar, and Charts)" for all four licence columns but has no entry for custom or saved views, so which licences include custom views is not yet published.
- **Meter.** The roadmap item and the Planner pages describe no meter for this feature.
- **Indirect cost.** Admin time to communicate the change and to answer licence questions if the feature turns out to be tiered.

## Scope

- **Users:** Planner users on the web, per the roadmap item. Which licences and plan types are in scope is not yet published.
- **Platforms:** Web, per the roadmap item.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, per the roadmap item.
- **Release phase:** General Availability, targeted for December CY2026; status In development.
- **Roles:** Planner's tenant-level PowerShell commands, including the organisation-wide switch, require a global admin. No role is documented for custom views themselves.

## Governance guidance

### Before rollout
- Watch Message center and the Microsoft Planner service description for an entry that names which licences include custom views.
- Tell plan owners and team leads in Planner on the web that saved views are coming, so they can plan shared triage and tracking views.
- Brief the helpdesk that Planner capabilities differ by licence, so a missing "save view" option may be a licensing question.

### At rollout
- Confirm in a test plan whether a saved view is personal or visible to other plan members before advising teams to rely on shared views.
- Check whether the option appears for users on a basic Microsoft 365 licence as well as Planner Plan 1 or Planner and Project Plan 3 users.

### After rollout
- Collect feedback from teams using saved views for triage and update internal Planner guidance with the views that work.
- Re-check the Planner admin documentation for any setting that governs custom views and add it to your Planner configuration records.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether custom views can be used in Planner, separately from Planner itself</strong><br><small>Tenant</small><br><small class="controls__note">Not documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Planner is available to the organisation at all (coarse alternative, not specific to custom views)</strong><br><small>Tenant</small><br><small class="controls__note">Global admin; Planner Tenant Admin PowerShell commands. Applies to basic plans in the Planner app in Teams and Web; premium plans are covered elsewhere.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PlannerConfiguration -IsPlannerAllowed $false</code> <a href="https://learn.microsoft.com/planner/disable-planner" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting specific to custom views at the time of writing (December 2026). The organisation-wide switch (`Set-PlannerConfiguration -IsPlannerAllowed`) is a coarse alternative: it turns off Planner for basic plans in Teams and on the web, not just saved views, and Microsoft documents it only through the Planner Tenant Admin PowerShell commands, which require a global admin. Removing a user's Planner licence is not a substitute: Microsoft says it only removes the Planner tile, and users can still reach planner.cloud.microsoft directly.

## Open questions

- Which licences include custom views: all Microsoft 365 Planner users, or only Planner Plan 1, Planner and Project Plan 3 or Microsoft Copilot holders? Watch the Microsoft Planner service description.
- Is a saved view personal, or can every member of the plan see and edit it?
- Do custom views work in basic, premium and unified plans alike, and do they carry across to Planner in Teams?
- Will Microsoft add a tenant setting or `Set-PlannerConfiguration` parameter to turn custom views off? Watch Message center and the Planner admin documentation.

<!-- rationale
risk: Low. The roadmap describes saving view settings (filters, sorting, grouping) for a plan; nothing in it describes new data access, sharing outside the plan or automated actions.
cost: Low. The only cost the sources show is admin and change-management time; which Planner licences include custom views is not yet published.
impact: Medium. Team leads and project managers who run triage and tracking in Planner on the web are the ones who will notice; other users see no change unless they use saved views.
-->

<!-- verifier-findings (2026-12-05, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Change & support; conflicts with controls[1].note and Governance controls / applicability: The organisation-wide Planner switch turns Planner off entirely. | Found: This article applies to: ... Basic plans in the Planner app in Teams and Web ... premium plans, see Disable Project for the web or Roadmap from Microsoft 365. | Fix: Replace 'which turns Planner off entirely' with 'which turns off basic plans in the Planner app in Teams and on the web; premium-plan controls are documented separately' in Risk assessment. The source is https://learn.microsoft.com/planner/disable-planner. | Source: https://learn.microsoft.com/planner/disable-planner
- [contradicted, blocker] Risk assessment: Change & support / absence: The organisation-wide Planner switch is the only documented off switch. | Found: You can turn off or turn on the app at the org level on the Manage apps page in the Teams admin center. ... go to Teams apps > Manage apps. ... search for the Planner app, select it, and then select Block. | Fix: Replace 'the only documented off switch is the organisation-wide Planner switch' with 'the documented IsPlannerAllowed switch is a coarse alternative'. This removes the false exclusivity without adding a Teams-only control unrelated to the web feature. | Source: https://learn.microsoft.com/microsoftteams/manage-planner-app
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model / licensing: The licensing model is unknown. | Found: Users with a qualifying Microsoft 365 license have access to a rich set of capabilities for individual and team work management. ... The capabilities available to users in Planner depend on their assigned licenses. | Fix: Set licensing.model to included under the standard's product-level licensing rule. Keep the notes' existing general Planner entitlement and the qualification 'Which licences include custom views is not yet published'; this does not establish that every Planner licence includes custom views. | Source: https://learn.microsoft.com/planner/planner-for-admins
-->
