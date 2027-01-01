---
title: "Planner: keyword filter searches task fields, notes, checklists and attachments"
slug: "planner-search-tasks-by-keyword-across-task-fields-notes-checklists-and-attachments"
roadmapId: 582252
topic: "modern-work"
products: ["Planner"]
summary: "Planner's filter by keyword is planned to match labels, bucket, dates, priority, custom fields, notes, checklists and attachments, not only titles, including in My Day and My Tasks. No admin setting is documented; tell users."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High"]
platforms: ["Desktop","Web"]
targetDate: "December CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Planner is included with Microsoft 365 Business Basic, Business Standard with Copilot, Business Premium with Copilot, Office 365 E1, E3, E5 and Microsoft 365 A1. Microsoft has published no licence specific to keyword search."
audiences: ["service-owner","change-adoption","end-user"]
tags: ["planner","teams","views","user-experience","gcc","gcc-high"]
sources:
  - title: "Microsoft 365 Roadmap item 582252"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582252"
    kind: "roadmap"
  - title: "Microsoft Planner for admins"
    url: "https://learn.microsoft.com/planner/planner-for-admins"
    kind: "learn"
  - title: "Microsoft Planner service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description"
    kind: "learn"
  - title: "Manage the Planner app for your organization in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/manage-planner-app"
    kind: "learn"
  - title: "Turn off Planner for your organization"
    url: "https://learn.microsoft.com/planner/disable-planner"
    kind: "learn"
videos: []
related: ["planner-my-tasks-redesign","planner-local-custom-fields-columns","planner-save-ai-generated-filters-in-planner-agent-chat"]
controls:
  - governs: "Whether keyword filtering searches task fields, notes, checklists and attachments, or titles only"
    scope: "tenant"
    ui: null
    api: null
    note: "No separate setting for this feature is documented on Microsoft Learn at the time of writing (December 2026)."
  - governs: "Whether Planner is available at all (coarse alternative, not specific to keyword search)"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > Planner > Block"
      docs: "https://learn.microsoft.com/microsoftteams/manage-planner-app"
    api:
      kind: "powershell"
      call: "Set-PlannerConfiguration -IsPlannerAllowed $false"
      docs: "https://learn.microsoft.com/planner/disable-planner"
    note: "Removes Planner, not just the new search. The Teams action blocks the Planner app; the PowerShell setting is documented for a global admin and covers basic plans in Teams and web and all plans in other Planner endpoints."
confidence: "low"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2026-12-01T23:59:32"
changes:
  - date: "2026-12-02"
    note: "New briefing on the planned expansion of Planner's keyword filter to task fields, notes, checklists and attachments."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 34 statements confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 62 statements confirmed"
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 62 statements confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 63 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2027-01-01"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 63
  confirmed: 62
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "ecdc25830647fa9d79c6b4b26188b987"
---

## What's changing

Microsoft plans to extend Planner's **filter by keyword** so that it searches more than task titles. According to the roadmap item, a keyword will also match task fields such as Labels, Bucket, Dates, Priority and custom fields, plus Notes, Checklists and Attachments, and matches will be highlighted. The roadmap says the same search will be available in My Day and My Tasks.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. Microsoft has not stated whether the wider search replaces the current title-only filter for everyone or is something users or administrators turn on, and it has not said whether "Attachments" means file names or file contents.

The roadmap item is **In development**, with general availability targeted for December CY2026, on Desktop and Web, for Worldwide (Standard Multi-Tenant), GCC and GCC High.

## Why it matters

This is a change to a tool people already use rather than a new capability. A user who types a keyword today and gets a short list may get a longer one, with matches found in notes, checklist items or attachments they did not expect to be searched. Expect a small number of questions to the help desk about why unrelated-looking tasks now appear in a filtered view, and plan a short note to Planner users.

Microsoft has not stated what happens on arrival, and Microsoft Learn documents no administrator setting for this feature at the time of writing (December 2026). The documented Planner availability switches (see the controls table) turn the whole app or service off, which is out of proportion to a search change.

## Risk assessment

**Data exposure**
- The roadmap describes a filter over tasks in Planner views; no source says it reaches plans or tasks a user could not already open. Whether matches respect plan membership in the same way as the current filter is not documented, so treat that as something to confirm in a test plan.
- Attachments on tasks in basic plans are stored in the SharePoint location for the group, and private tasks and their attachments are stored in Exchange. If the search reads attachment contents rather than names, text inside those files becomes a way to find a task; Microsoft has not said which.

**Security & identity**
- No change described: the roadmap names no new sign-in, permission or connection.

**Autonomy & actions**
- No change: the feature filters and highlights tasks and, as described, changes nothing.

**Change & support**
- Keyword filters return more results than before, including in My Day and My Tasks. Users who rely on title-only filtering (for example, a naming convention in titles) may see different results with no setting documented to keep the old behaviour.

## Cost and licensing

The [Microsoft Planner for admins](https://learn.microsoft.com/planner/planner-for-admins) page lists the plans that include Planner: Microsoft 365 Business Basic, Microsoft 365 Business Standard with Copilot, Microsoft 365 Business Premium with Copilot, Office 365 E1, Office 365 E3, Office 365 E5 and Microsoft 365 A1. The [Microsoft Planner service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description) lists My Day and My Tasks for Microsoft 365, Planner Plan 1, Planner and Project Plan 3 and Microsoft 365 Copilot.

Custom fields, one of the fields the roadmap says will be searchable, are licensed separately from search: the service description gives **Local custom fields** as "View only" for Planner included in Microsoft 365, and "Yes" for Planner Plan 1, Planner and Project Plan 3 and Microsoft 365 Copilot.

No meter is documented for this feature. A licence or price specific to keyword search is not yet published. The indirect cost is the time to tell Planner users that keyword filters now match more than titles.

## Scope

- **Users:** people who use Planner and its keyword filter, including in My Day and My Tasks, per the roadmap item.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC and GCC High, as the roadmap lists them.
- **Platforms:** Desktop and Web, as the roadmap lists them. Mobile is not listed on the roadmap item.
- **Release phase:** General Availability, targeted for December CY2026.
- **Plan types:** the roadmap does not say whether the search covers basic, unified and premium plans alike.
- **Prerequisites:** none stated beyond Planner itself.

## Governance guidance

### Before rollout
- Tell Planner users and team leads that filter by keyword is planned to match notes, checklists, attachments, labels, buckets, dates, priority and custom fields, not only titles.
- Brief the help desk that a longer filtered list after the change is expected behaviour, and that highlighted text shows where the match was found.
- Check Message center for a post on this roadmap item that states the default and rollout dates.

### At rollout
- Test the filter in a plan whose tasks have notes, checklist items and attachments, and record whether attachment names or contents are matched.
- Confirm in a plan with restricted membership that a keyword search in My Tasks returns only tasks the user could already open.

### After rollout
- Update any internal Planner guidance that relies on title-only keyword filtering.
- Watch help desk tickets for confusion about filter results and add the answer to your Planner FAQ.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether keyword filtering searches task fields, notes, checklists and attachments, or titles only</strong><br><small>Tenant</small><br><small class="controls__note">No separate setting for this feature is documented on Microsoft Learn at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Planner is available at all (coarse alternative, not specific to keyword search)</strong><br><small>Tenant</small><br><small class="controls__note">Removes Planner, not just the new search. The Teams action blocks the Planner app; the PowerShell setting is documented for a global admin and covers basic plans in Teams and web and all plans in other Planner endpoints.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › Planner › Block <a href="https://learn.microsoft.com/microsoftteams/manage-planner-app" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PlannerConfiguration -IsPlannerAllowed $false</code> <a href="https://learn.microsoft.com/planner/disable-planner" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns the wider keyword search on or off, or limits it to titles, at the time of writing (December 2026). The documented Planner switches remove Planner altogether: the Teams admin center **Block** action on the Planner app, and `Set-PlannerConfiguration -IsPlannerAllowed $false`, which the Planner documentation describes for a global admin and which applies to basic plans in the Planner app in Teams and web and to all plans in other Planner endpoints. Neither is a proportionate response to a search change; they are listed so readers know what exists.

## Open questions

- Does the wider keyword search arrive for every user automatically, or does a user or administrator turn it on? Watch Message center for a post on roadmap item 582252.
- Does "Attachments" mean the attachment's name and link, or the text inside the file?
- Does the search cover basic, unified and premium plans alike, and which custom fields does it read in each?
- Will Planner mobile apps get the same search, given that the roadmap lists only Desktop and Web?
- Will Microsoft document any setting to keep keyword filtering to titles only? Watch the Microsoft Planner for admins pages on Microsoft Learn.

<!-- rationale
risk: Low. The roadmap describes a wider keyword filter inside Planner's existing views; no Microsoft source describes new data access, sharing or actions.
cost: Low. Planner is included with the Microsoft 365 and Office 365 plans Microsoft lists; the only cost the sources show is time to tell users about the change. Nothing specific to this feature is published.
impact: Medium. Planner users who filter by keyword will see more tasks match, with highlighted matches, in plans, My Day and My Tasks.
-->

<!-- verifier-findings (2027-01-01, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Data exposure, first bullet / applicability: Whether matches respect plan membership in the same way as the current filter is not documented. | Found: Within Planner, each Plan is inside a container, and access to the plan is defined by the container. For example, if the Plan is inside a Modern Group, then the members of the Group can see the contents of the Plan. | Fix: Replace 'Whether matches respect plan membership in the same way as the current filter is not documented, so treat that as something to confirm in a test plan.' with 'Microsoft documents that access to each Planner plan is defined by its container; for group-backed plans, group members can see the plan contents.' Cite https://learn.microsoft.com/planner/planner-security-privacy-compliance. The rollout test can remain as verification advice. | Source: https://learn.microsoft.com/planner/planner-security-privacy-compliance
-->
