---
title: "Microsoft Teams: save immersive event templates to shared Immersive Collections"
slug: "microsoft-teams-create-custom-templates-for-immersive-events-in-microsoft-teams"
roadmapId: 542794
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Organisers can save customised immersive events as reusable templates in private Immersive Collections shared with owners and members. Launched; no admin action is required, but immersive events retire on April 2, 2027."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Plan for immersive events in Teams says organisers, co-organisers and attendees need a commercial Teams licence, such as Microsoft Teams Enterprise or a Microsoft 365/Office 365 plan that includes Teams. No licence specific to templates or Collections is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","teams-events","immersive-events","events-policy","microsoft-365-groups","sensitivity-labels"]
sources:
  - title: "Manage immersive collections in Teams"
    url: "https://learn.microsoft.com/microsoftteams/teams-immersive-collections"
    kind: "learn"
  - title: "Plan for immersive events in Teams"
    url: "https://learn.microsoft.com/microsoftteams/immersive-events"
    kind: "learn"
  - title: "Use custom environments in Teams immersive events"
    url: "https://learn.microsoft.com/microsoftteams/teams-immersive-custom-environments"
    kind: "learn"
  - title: "Manage who can schedule and attend events in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/set-up-events"
    kind: "learn"
  - title: "Set-CsTeamsEventsPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy"
    kind: "learn"
  - title: "Manage who can create Microsoft 365 Groups"
    url: "https://learn.microsoft.com/microsoft-365/solutions/manage-creation-of-groups"
    kind: "learn"
  - title: "Set up self-service group management in Microsoft Entra ID"
    url: "https://learn.microsoft.com/entra/identity/users/groups-self-service-management"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 542794"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=542794"
    kind: "roadmap"
videos: []
related: ["microsoft-teams-save-your-event-as-template-to-reuse-event-configurations","microsoft-teams-events-in-meet-app-in-teams","sensitivity-labels"]
controls:
  - governs: "Whether organisers can schedule immersive events, where templates are saved and used"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Events policies > policy > Immersive events"
      docs: "https://learn.microsoft.com/microsoftteams/immersive-events"
    api:
      kind: "powershell"
      call: "Set-CsTeamsEventsPolicy -Identity <policy name> -ImmersiveEvents Disabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy"
    note: "Assigned to users and groups. -ImmersiveEvents defaults to Enabled. The cmdlet reference says this policy is currently still in preview."
  - governs: "Which users can create Microsoft 365 groups, a prerequisite for creating a Collection"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Update-MgBetaDirectorySetting -DirectorySettingId $settingsObjectID -BodyParameter $params"
      docs: "https://learn.microsoft.com/microsoft-365/solutions/manage-creation-of-groups"
    note: "The body sets EnableGroupCreation and GroupCreationAllowedGroupId in the Group.Unified setting. Affects all group-based services. Needs Microsoft Entra ID P1 or P2."
  - governs: "Switch for immersive templates and Collections separate from immersive events"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting at the time of writing (December 2026); use the events policy in row 1."
confidence: "medium"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-05-18T22:30:51"
changes:
  - date: "2026-12-11"
    note: "New briefing: immersive event templates and Immersive Collections, the events policy that governs them, the group-creation prerequisite and the April 2, 2027 retirement."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 66 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-11"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 66
  confirmed: 63
  unconfirmed: 0
  contradicted: 3
  attempts: 1
  hash: "751d78371a6dd65ef30929260f5931e6"
---

## What's changing

Event organisers can save a customised immersive event (a 3D event space in Teams) as a reusable template and keep it in an Immersive Collection, a shared workspace where the Collection's owners and members store and manage templates. Microsoft Learn's *Manage immersive collections in Teams* page defines a template as an environment (a .glb 3D file, prebuilt or uploaded) combined with objects such as images, videos and 3D models.

There are two ways to make a template: from an immersive event's schedule form (**Immersive experience template** > **...** > **Save as template**), or by uploading a custom environment to a Collection and choosing **Create template**. Once created, a template is visible to all owners and members of the Collection and appears as an option when scheduling a new immersive event. Collections are private by default and people must be added explicitly, as an **Owner** (full control, including members and settings) or a **Member** (can use templates to schedule events, edit existing templates and add new ones).

The roadmap item places the feature in the Teams Meet app; the Learn page says Collections are created and managed in the Events app on Teams desktop (see /features/microsoft-teams-events-in-meet-app-in-teams/). The roadmap lists the item as Launched, General Availability, targeted for February CY2026, for Desktop and Mac in the Worldwide (Standard Multi-Tenant) cloud.

Two Microsoft pages disagree. At the time of writing (December 2026), *Plan for immersive events in Teams* still lists "Immersive templates can't be saved for reuse across events (coming soon)" as a known limitation, while the Collections page documents saving them. The Plan page also states that immersive events will retire on April 2, 2027.

## Why it matters

Templates and Collections are something an organiser chooses to build, and Microsoft Learn documents no admin switch specific to them at the time of writing (December 2026). What changes is who sees event content: anything placed in a template is visible to every owner and member of its Collection, and members can edit and add templates. Each Collection becomes a small shared library run by its owners rather than by IT.

The larger point is timing. Microsoft retires immersive events on April 2, 2027, under four months from today, and says more information will be shared as it becomes available. Templates and custom environments built now have a short working life, so steer organisers away from heavy work on custom 3D environments unless an event before that date justifies it.

## Risk assessment

**Data exposure**
- A template carries its objects (images, videos, 3D models) to every owner and member of the Collection. Collections are private by default, so exposure follows whom an owner adds.
- The Plan page notes that event customisations often reference files stored in Microsoft 365. Confirm with a test Collection who can open referenced images and videos before organisers add confidential material.
- Creating a Collection offers a sensitivity label; the labels available depend on your organisation's Microsoft Purview configuration.

**Security & identity**
- Members can edit existing templates, not only use them, so a template's content is only as controlled as its member list.
- Guests can be invited to immersive events as attendees but can't be organisers or co-organisers, according to the Plan page.

**Autonomy & actions**
- Nothing new: templates are content that organisers build and apply when they schedule an event.

**Change & support**
- Immersive events retire on April 2, 2027, so support questions about templates have a fixed horizon.
- Custom environment uploads must be under 250 MB; the custom environments page says files over 100 MB might cause degraded event performance and files approaching 250 MB might fail to upload.
- The roadmap says Meet app while Learn says Events app, and the Plan page's known limitations contradict the Collections page; expect confused help-desk tickets.

## Cost and licensing

**Licence.** *Plan for immersive events in Teams* says organisers, co-organisers and attendees must have a commercial Teams licence, such as Microsoft Teams Enterprise or any Microsoft 365/Office 365 plan that includes Teams (Business Basic, Business Standard, Business Premium, Microsoft 365 E3/E5, or Office 365 E1/E3/E5). Templates and Collections are part of immersive events, so that is the requirement. Microsoft publishes no licence specific to templates or Collections.

**Indirect costs.** Organisers' and designers' time building environments and templates that retire with immersive events on April 2, 2027. If you restrict who can create Microsoft 365 groups (row 2 of the controls table), *Manage who can create Microsoft 365 Groups* says the admin who configures it and the members allowed to create groups need Microsoft Entra ID P1 or P2 or Microsoft Entra Basic Education licences.

## Scope

- **Users:** organisers with a commercial Teams licence. Creating a Collection requires the ability to create Microsoft 365 groups; a user without it can ask an IT admin to create a Collection and add them as a member.
- **Platforms:** the roadmap lists Desktop and Mac; the Collections page says Collections are created and managed in the Events app on Teams desktop. The Plan page lists Teams on the web, Teams on mobile, VDI, Microsoft Teams Rooms and dial-in as not supported for immersive events.
- **Clouds:** the roadmap lists Worldwide (Standard Multi-Tenant). The Plan page says immersive events aren't supported in GCC, GCCH, sovereign clouds or EDU environments.
- **Admin roles:** the Plan page names Global Administrator or Billing Administrator for assigning Teams licences.
- **Rollout:** Launched, General Availability, per the roadmap record.

## Governance guidance

### Before rollout
- Decide with the owners of your event programme whether new immersive templates are worth building before immersive events retire on April 2, 2027.
- Check which events policies have **Immersive events** turned on (Teams admin center > Meetings > Events policies); the `-ImmersiveEvents` parameter of `Set-CsTeamsEventsPolicy` defaults to `Enabled`.
- Check whether your tenant restricts Microsoft 365 group creation (row 2); if it does, decide who will create Collections on organisers' behalf.

### At rollout
- Tell organisers that Collections are private by default and that every owner and member of a Collection sees and can edit its templates.
- Tell organisers which sensitivity label to choose when they create a Collection.
- Give designers the custom environment limits: under 250 MB per upload, with 100 MB or less recommended.

### After rollout
- Ask Collection owners to review their member lists after each event programme.
- Watch the *Plan for immersive events in Teams* page and Message center for retirement details, including what happens to Collections and templates.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether organisers can schedule immersive events, where templates are saved and used</strong><br><small>User</small><br><small class="controls__note">Assigned to users and groups. -ImmersiveEvents defaults to Enabled. The cmdlet reference says this policy is currently still in preview.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Events policies › policy › Immersive events <a href="https://learn.microsoft.com/microsoftteams/immersive-events" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEventsPolicy -Identity &lt;policy name&gt; -ImmersiveEvents Disabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users can create Microsoft 365 groups, a prerequisite for creating a Collection</strong><br><small>Tenant</small><br><small class="controls__note">The body sets EnableGroupCreation and GroupCreationAllowedGroupId in the Group.Unified setting. Affects all group-based services. Needs Microsoft Entra ID P1 or P2.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-MgBetaDirectorySetting -DirectorySettingId $settingsObjectID -BodyParameter $params</code> <a href="https://learn.microsoft.com/microsoft-365/solutions/manage-creation-of-groups" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Switch for immersive templates and Collections separate from immersive events</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such setting at the time of writing (December 2026); use the events policy in row 1.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- The events policy decides who can schedule immersive events, which is where templates are saved and used. Microsoft does not say whether turning **Immersive events** off also removes access to Collections a user already belongs to.
- Collection membership is managed by each Collection's owners in the Events app (**Manage** > **View Immersive Collections**, then **Add people** under **Members**), not in an admin centre.
- The group-creation restriction affects every service that relies on groups, including Microsoft Teams, Outlook, SharePoint and Planner, and the page says it can't prevent members of certain roles, such as Teams Service Administrator, from creating groups. Microsoft Entra ID also has a setting labelled "Users can create Microsoft 365 groups in Azure portals, API or PowerShell", which its page describes in those terms.

## Open questions

- Does creating a Collection create a Microsoft 365 group, and where are its templates and uploaded .glb environments stored? Watch the *Manage immersive collections in Teams* page.
- What happens to Collections, templates and custom environments when immersive events retire on April 2, 2027: are they deleted, and can they be exported? Watch Message center and the *Plan for immersive events in Teams* page.
- Does an events policy with **Immersive events** off also stop a user opening or editing Collections they belong to?
- Can guests be added as Collection members, given that they can't organise immersive events?
- When will the Plan page's known limitation on saving templates be updated to match the Collections page?

<!-- rationale
risk: Low. Collections are private by default and people must be added explicitly, so template content reaches only the owners and members a Collection's owner chooses, inside the existing events policy.
cost: Low. Immersive events need a commercial Teams licence such as Teams Enterprise or a Microsoft 365 plan that includes Teams; the real cost is organisers' time on templates that retire with immersive events on April 2, 2027.
impact: Low. Only event organisers who choose to build immersive templates, and the people they add to a Collection, notice the change.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[1].ui; rendered controls table / absence: Microsoft has not documented an admin UI for controlling Microsoft 365 group creation. | Found: Select Microsoft Entra ID. Select All groups > Groups, and then select General settings. ... Set Users can create Microsoft 365 groups in Azure portals, API or PowerShell to Yes or No. | Fix: Replace controls[1].ui=null with surface 'Microsoft Entra admin center', path 'Microsoft Entra ID > All groups > Groups > General > Users can create Microsoft 365 groups in Azure portals, API or PowerShell', docs 'https://learn.microsoft.com/entra/identity/users/groups-self-service-management'. Add to the existing note: 'The UI controls the creation toggle; the documented script also sets the allowed-creators exception group through GroupCreationAllowedGroupId.' Make the same correction in the rendered table. | Source: https://learn.microsoft.com/entra/identity/users/groups-self-service-management
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].api; rendered controls table / command: Set-CsTeamsEventsPolicy -Identity <policy name> -ImmersiveEvents Disabled prevents organisers with that policy creating immersive events. | Found: To prevent organizers with this policy from creating immersive, use the following script: Set-CsTeamsEventsPolicy -Identity <policy name> -ImmersiveEvents Disabled | Fix: Keep the call. Add to row 1's note: 'The Plan page explicitly documents Disabled; the cmdlet reference currently lists only Enabled under possible values for -ImmersiveEvents.' Both https://learn.microsoft.com/microsoftteams/immersive-events and https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseventspolicy were checked. | Source: https://learn.microsoft.com/microsoftteams/immersive-events
- [supported, minor] Governance controls: Collection membership path / admin-path: Collection owners manage membership in Events through Manage > View Immersive Collections, then Add people under Members. | Found: Select Manage, then scroll down and select View Immersive Collections. ... Open the Collection, and then select Add people under Members. | Fix: Write the full documented route as 'Teams desktop > Events app > Manage > View Immersive Collections > collection > Members > Add people'. The omitted Collection selection is a permitted item-selection omission, not a blocker. | Source: https://learn.microsoft.com/microsoftteams/teams-immersive-collections
- [contradicted, minor] Governance guidance: At rollout, sensitivity-label instruction / consistency: The checklist instructs organisers which Collection sensitivity label to choose, but the controls table has no corresponding row. | Found: Tell organisers which sensitivity label to choose when they create a Collection. | Controls cover immersive-event scheduling, group creation and a separate-switch absence, but not sensitivity-label selection. | Fix: Remove the checklist bullet 'Tell organisers which sensitivity label to choose when they create a Collection.' Do not add a control row in this correction.
- [contradicted, minor] Governance guidance: After rollout, member-list review / consistency: The checklist tells Collection owners to review membership, but membership has no row in the controls table. | Found: Ask Collection owners to review their member lists after each event programme. | The controls table has no Collection-membership row. | Fix: Remove the checklist bullet 'Ask Collection owners to review their member lists after each event programme.' Do not add a control row in this correction.
-->
