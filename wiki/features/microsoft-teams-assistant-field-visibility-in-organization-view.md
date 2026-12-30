---
title: "Microsoft Teams: assistant shown in the Organization view of the profile card and in Org Explorer"
slug: "microsoft-teams-assistant-field-visibility-in-organization-view"
roadmapId: 565221
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "A person's designated assistant now shows on the profile card's Organization view and in Org Explorer in Teams. Users set it themselves by default; admins decide in the SharePoint admin center whether the field is used and who sees it."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac","Web"]
targetDate: "July CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's Org Explorer page says Org Explorer is available to all Microsoft 365 enterprise customers. The Assistant support article names no licence for the Assistant field itself."
audiences: ["m365-admin","service-owner","compliance","change-adoption"]
tags: ["teams","user-profiles","organizational-data-service","sharepoint","privacy","copilot-connectors","hris-import","microsoft-graph"]
sources:
  - title: "Microsoft 365 Roadmap 565221"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=565221"
    kind: "roadmap"
  - title: "Add an assistant on your profile in Microsoft 365"
    url: "https://support.microsoft.com/office/add-an-assistant-on-your-profile-in-microsoft-365-66080b84-e98b-40bb-baa6-f5acdca2b28f"
    kind: "docs"
  - title: "People relationships in Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365/admin/people-relationships-m365"
    kind: "learn"
  - title: "Introducing Org Explorer"
    url: "https://learn.microsoft.com/viva/people-in-viva/introducing-org-explorer"
    kind: "learn"
  - title: "Microsoft 365 Organizational Data Service - Attribute reference"
    url: "https://learn.microsoft.com/viva/orgdata-attributes"
    kind: "learn"
  - title: "Manage profile source precedence in Microsoft 365"
    url: "https://learn.microsoft.com/graph/profilepriority-configure-profilepropertysetting"
    kind: "learn"
  - title: "Manage data precedence for organizational data"
    url: "https://learn.microsoft.com/microsoft-365-apps/org-data-service/manage/manage-data-precedence"
    kind: "learn"
  - title: "Add and edit user profile properties in SharePoint"
    url: "https://learn.microsoft.com/sharepoint/add-and-edit-user-profile-properties"
    kind: "learn"
videos: []
related: ["user-profiles","organizational-data-service","copilot-connectors"]
controls:
  - governs: "Whether the Assistant field is disabled, optional or required, its default privacy and whether users can override it"
    scope: "tenant"
    ui:
      surface: "SharePoint admin center"
      path: "More features > User profiles > Open > People > Manage User Properties > property > Edit > Policy Settings"
      docs: "https://learn.microsoft.com/sharepoint/add-and-edit-user-profile-properties"
    api: null
    note: "The Assistant support article places these settings in the SharePoint admin center; the route is Learn's general one for a user profile property. Needs SharePoint admin permissions."
  - governs: "Which source's profile data is displayed when HR connectors and Microsoft Entra ID overlap"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Microsoft 365 Organizational Data Service > Settings > Data prioritization > Edit data prioritization"
      docs: "https://learn.microsoft.com/microsoft-365-apps/org-data-service/manage/manage-data-precedence"
    api:
      kind: "graph"
      call: "PATCH /v1.0/admin/people/profilePropertySettings/{id}"
      docs: "https://learn.microsoft.com/graph/profilepriority-configure-profilepropertysetting"
    note: "The request body sets prioritizedSourceUrls. Global Administrator for the admin centre route. Microsoft's pages disagree on whether user-entered assistants are subject to it."
confidence: "high"
created: "2026-12-08"
updated: "2026-12-08"
roadmapModified: "2026-08-18T23:05:00"
changes:
  - date: "2026-12-08"
    note: "New briefing: the Assistant field in Teams' Organization view and Org Explorer, its SharePoint admin center policy and HR data precedence."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 46 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 53 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 58 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 60 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 60
  confirmed: 57
  unconfirmed: 2
  contradicted: 1
  attempts: 0
  hash: "b487e47cec21d91567ed73e13637ba2c"
---

## What's changing

Teams now shows a person's assistant in the Organization view of the profile card and in Org Explorer, so colleagues can see who handles an executive's scheduling and coordination. The roadmap item states the designation is informational only and does not grant permissions, change roles or affect the organisational hierarchy.

Microsoft's support article [Add an assistant on your profile in Microsoft 365](https://support.microsoft.com/office/add-an-assistant-on-your-profile-in-microsoft-365-66080b84-e98b-40bb-baa6-f5acdca2b28f) describes the field behind it. The profile owner adds the assistant through the profile editor, and only the profile owner can manage it. A profile holds one assistant at a time, which can be an internal user or a guest user with a profile in the directory. Setting the field sends no notification to the person named, changes can take up to 24 hours to appear, and when the assistant leaves the organisation the value is cleared. By default the assistant is visible to everyone in the organisation. Administrators can also bring assistant data in from HR systems through the Custom People Connector, the SAP SuccessFactors connector or the Workday connector; Microsoft 365 Organizational Data Service has a reserved attribute for this data, `Microsoft_AssistantsEmail`.

The support article lists Org Explorer in Teams among the places the assistant appears. Its list of profile card surfaces names Outlook Web, New Outlook, SharePoint and Copilot, and does not name Teams; the roadmap item is the source for the Teams profile card.

The roadmap item is **Launched**, targeted for July CY2026, for General Availability and Targeted Release, on Desktop, Mac and Web, in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

This puts a relationship that was mostly held in HR systems or in people's heads onto a surface every Teams user opens. Where nobody acts, the field stays optional and each user decides whether to name an assistant, visible to everyone in the organisation, so profiles will fill unevenly and some will name people who have since changed role. Copilot can also reason over the assistant values held for a user, so the data reaches more than the card.

The decision for administrators is ownership: leave the field to users, make it required, disable it, or feed it from HR data. If HR data is ingested, check which value wins, because two Microsoft pages answer that differently (see Risk assessment).

## Risk assessment

**Data exposure**
- The assistant's name is visible to everyone in the organisation by default. Administrators can set the default privacy to Only Me and decide whether users can override it in the SharePoint admin center (controls table, first row).
- A user from an external tenant can be named as an assistant. Users in the profile owner's tenant see that relationship; the assistant in the other tenant does not, as Microsoft describes cross-tenant assistant information as not surfaced across tenants.

**Security & identity**
- No change to access: Microsoft states the designation grants no permissions, access or capabilities and does not depend on the reporting hierarchy. Naming an assistant therefore gives that person no calendar or mailbox access.

**Autonomy & actions**
- No change: nothing acts on the field. Setting it triggers no notification or workflow.

**Change & support**
- Conflicting values: the support article says a connector-ingested value from the highest-priority source is displayed over a user-entered one, while Microsoft Graph's source precedence page says the people card prioritises the user-entered executive assistant and that this order can't be changed. Test with one executive before relying on ingested data.
- Stale data: Microsoft documents the value being cleared when the assistant leaves the organisation, and only the profile owner manages a user-entered value, so expect helpdesk questions when assistants move between executives.

## Cost and licensing

- **Licence:** Microsoft's [Org Explorer page](https://learn.microsoft.com/viva/people-in-viva/introducing-org-explorer) says Org Explorer is available to all Microsoft 365 enterprise customers. The Assistant support article names no licence for the field.
- **Meter:** Microsoft publishes no meter or charge for the Assistant field.
- **Indirect costs:** admin time to choose the field's policy in the SharePoint admin center and, where HR data is used, to set up a people data connector or Organizational Data Service import and its data precedence.

## Scope

- **Users:** any profile owner can add one assistant, unless an administrator has disabled the field or restricted editing. The assistant can be an internal user or a guest user.
- **Who configures it:** the field's policy is in the SharePoint admin center, which needs an account with SharePoint admin permissions. Data precedence in Microsoft 365 Organizational Data Service is documented for the Global Administrator.
- **Surfaces:** Organization view of the Teams profile card and Org Explorer in Teams, per the roadmap item; Microsoft's support article also lists profile cards in Outlook Web, New Outlook, SharePoint and Copilot, and Org Explorer in Outlook Web, New Outlook, Copilot Hub and the Copilot Windows app.
- **Platforms and clouds:** Desktop, Mac and Web; Worldwide (Standard Multi-Tenant) on the roadmap item.
- **Release:** General Availability and Targeted Release; status Launched.

## Governance guidance

### Before rollout
- Decide whether the Assistant field should be disabled, optional or required, and set it in the SharePoint admin center user profile property's Policy Settings.
- Choose the default privacy (Everyone or Only Me) and whether users can override it, in the same Policy Settings section.
- Decide whether assistant data should come from users or from HR, and who owns correcting it.

### At rollout
- Tell executives and assistants that the field is informational, notifies nobody and does not grant mailbox or calendar access.
- Check data precedence under Microsoft 365 Organizational Data Service > Settings > Data prioritization if HR assistant data is imported, or with the Microsoft Graph profilePropertySettings call.
- Test one executive with both a user-entered and an HR-ingested assistant and record which value Teams shows.

### After rollout
- Spot-check senior leaders' profile cards in Teams and Org Explorer for stale or external assistants.
- Re-run the precedence test after adding or reordering a people data connector.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Assistant field is disabled, optional or required, its default privacy and whether users can override it</strong><br><small>Tenant</small><br><small class="controls__note">The Assistant support article places these settings in the SharePoint admin center; the route is Learn's general one for a user profile property. Needs SharePoint admin permissions.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>More features › User profiles › Open › People › Manage User Properties › property › Edit › Policy Settings <a href="https://learn.microsoft.com/sharepoint/add-and-edit-user-profile-properties" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which source's profile data is displayed when HR connectors and Microsoft Entra ID overlap</strong><br><small>Tenant</small><br><small class="controls__note">The request body sets prioritizedSourceUrls. Global Administrator for the admin centre route. Microsoft's pages disagree on whether user-entered assistants are subject to it.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Microsoft 365 Organizational Data Service › Settings › Data prioritization › Edit data prioritization <a href="https://learn.microsoft.com/microsoft-365-apps/org-data-service/manage/manage-data-precedence" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/admin/people/profilePropertySettings/{id}</code> <a href="https://learn.microsoft.com/graph/profilepriority-configure-profilepropertysetting" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- The Assistant support article says the SharePoint admin center controls the field: disable it or set it as optional (the default) or required, set its default privacy to Everyone (the default) or Only Me, and choose whether users can override that privacy (by default they cannot). The path in the table is the route Learn gives for editing a user profile property's Policy Settings.
- Source precedence decides which source's value is displayed when connectors and Microsoft Entra ID both hold data. Microsoft's two pages disagree on whether a user-entered assistant beats an HR-ingested one, so treat the precedence controls as governing ingested sources and test the user-entered case.
- Org Explorer itself can be hidden for the whole organisation from the Microsoft 365 admin center, per the [Org Explorer page](https://learn.microsoft.com/viva/people-in-viva/introducing-org-explorer); that removes the app, not the assistant on the profile card.
- Microsoft Learn documents no PowerShell or API equivalent for the Assistant property's policy settings at the time of writing (December 2026).

## Open questions

- When a user-entered assistant and an HR-ingested assistant differ, which one does the Teams profile card show? Microsoft's support article and the Graph source precedence page give opposite answers; watch both pages.
- Does disabling the Assistant property in the SharePoint admin center also remove assistant values ingested by connectors from the Teams profile card and Org Explorer?
- Will the Assistant support article add the Teams profile card to its list of surfaces, and does the Organization view follow the same privacy setting?
- Will Microsoft document a PowerShell or Graph way to set the Assistant property's policy, for tenants that script SharePoint configuration?

<!-- rationale
risk: Low. The Assistant field is informational and grants no permissions or access; the exposure is one more name visible to everyone in the organisation by default, which the SharePoint admin center can restrict or disable.
cost: Low. Org Explorer is available to all Microsoft 365 enterprise customers and Microsoft publishes no separate licence or meter for the Assistant field; the cost is admin time to set the field's policy and any HR data precedence.
impact: Medium. Executives, their assistants and colleagues who look them up notice it, wherever an assistant has been entered by the user or ingested from HR data.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters: opening sentence / behaviour: The assistant relationship was previously mostly held in HR systems or people's heads. | Found: Searched: 'Teams assistant Organization previously' and 'Assistant profile card previously Teams'. Read the roadmap, Assistant support article, People relationships, Org Explorer and Graph precedence; none states this historical distribution. | Fix: Replace the opening sentence of Why it matters with: 'This makes an assistant relationship easier to find in Teams.'
- [unsupported, major] Why it matters: opening sentence / behaviour: Every Teams user opens the surface receiving assistant information. | Found: Searched: 'Assistant profile card previously Teams' and 'Teams assistant Organization previously'. Read Org Explorer, People relationships and the Assistant support article; they describe availability, not universal usage. | Fix: Replace the opening sentence of Why it matters with: 'This makes an assistant relationship easier to find in Teams.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].note; Scope: Who configures it; rendered controls table / role: SharePoint admin permissions provide access to the SharePoint admin center used to manage profile properties. | Found: Users assigned the SharePoint Administrator role have access to the SharePoint admin center | Fix: Add https://learn.microsoft.com/sharepoint/sharepoint-admin-role to sources for the SharePoint admin permissions statement. | Source: https://learn.microsoft.com/sharepoint/sharepoint-admin-role
- [supported, minor] controls[1].ui; rendered controls table; Governance guidance: At rollout / admin-path: Data precedence is configured at Microsoft 365 admin center > Microsoft 365 Organizational Data Service > Settings > Data prioritization > Edit data prioritization. | Found: On the left, select Settings. ... Under Data prioritization, select Edit data prioritization. ... Use the arrows in the table to re-order the list of connectors based on how you'd like to prioritize the data. | Fix: Append 'Use the arrows in the table to re-order connectors.' to controls[1].note and the corresponding rendered table note. | Source: https://learn.microsoft.com/microsoft-365-apps/org-data-service/manage/manage-data-precedence
- [supported, minor] Governance controls: Org Explorer visibility bullet / applicability: The Org Explorer article describes whole-organisation app visibility management in the Microsoft 365 admin center, rather than a control of the Assistant profile property. | Found: Admins can manage visibility of Org Explorer for their entire organization in the Microsoft Admin Center. | Fix: Remove the Org Explorer visibility bullet. Its linked controls page, https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365, says Microsoft 365 admin center changes affect Outlook and the Microsoft Copilot application, while Teams requires the Teams admin center. | Source: https://learn.microsoft.com/viva/people-in-viva/introducing-org-explorer
- [contradicted, minor] front matter: action / consistency: The review action rating fits a change to existing Teams displays for which the briefing recommends communication and privacy decisions. | Found: action: "review"; "Teams now shows a person's assistant in the Organization view of the profile card and in Org Explorer"; "Tell executives and assistants that the field is informational" | Fix: Set action to 'prepare': the visibility change arrives on existing Teams surfaces and calls for communication or a privacy decision; review is reserved for an optional capability or control that changes nothing until chosen.
-->
