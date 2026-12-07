---
title: "Outlook: show HR properties such as cost center, division and employee type on profile cards"
slug: "outlook-new-third-party-enriched-properties-available-for-customizing-profile-cards"
roadmapId: 503111
topic: "modern-work"
products: ["Outlook"]
summary: "Admins can now show Division, Role, Employee number, Employee type and Cost center on Microsoft 365 profile cards, fed from HR systems. They are hidden until an admin turns them on; decide which are fit for every colleague to see."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "January CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "The profile card settings page lists Global Administrator or People Administrator as the prerequisite and names no licence. Feeding the data through Microsoft 365 Organizational Data Service needs at least one Exchange Online licence in the tenant for Microsoft 365 Profile."
audiences: ["m365-admin","service-owner","compliance"]
tags: ["outlook","user-profiles","organizational-data-service","copilot-connectors","hris-import","m365-admin-center","microsoft-graph","privacy"]
sources:
  - title: "Microsoft 365 Roadmap 503111"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=503111"
    kind: "roadmap"
  - title: "Enriching and customizing your organization's profile cards"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/customize-profile-cards"
    kind: "learn"
  - title: "Manage people data and related experiences from the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/people-settings-in-microsoft-365-admin-center"
    kind: "learn"
  - title: "Use people data connectors with Microsoft 365 Copilot"
    url: "https://learn.microsoft.com/graph/peopleconnectors"
    kind: "learn"
  - title: "Build Microsoft 365 Copilot connectors for people data"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/build-connectors-with-people-data"
    kind: "learn"
  - title: "How to get started with Microsoft 365 Organizational Data Service"
    url: "https://learn.microsoft.com/microsoft-365-apps/org-data-service/get-started"
    kind: "learn"
  - title: "Microsoft 365 Organizational Data Service - Attribute reference"
    url: "https://learn.microsoft.com/microsoft-365-apps/org-data-service/import/orgdata-attributes"
    kind: "learn"
  - title: "Use your organizational data in Microsoft 365 and Microsoft Viva"
    url: "https://learn.microsoft.com/microsoft-365-apps/org-data-service/organizational-data"
    kind: "learn"
  - title: "Manage data precedence for organizational data"
    url: "https://learn.microsoft.com/microsoft-365-apps/org-data-service/manage/manage-data-precedence"
    kind: "learn"
  - title: "Prerequisites for deploying connectors"
    url: "https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites"
    kind: "learn"
  - title: "profileCardProperty resource type"
    url: "https://learn.microsoft.com/graph/api/resources/profilecardproperty"
    kind: "learn"
  - title: "Which Microsoft Entra ID custom extension attributes show on profile cards (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/add-properties-profilecard"
    kind: "learn"
  - title: "Which source wins when several supply the same profile property (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/profilepropertysetting-update"
    kind: "learn"
  - title: "Which people data connectors feed HR data into Microsoft 365 profiles (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/externalconnectors-externalconnection-delete"
    kind: "learn"
videos: []
related: ["outlook-enriching-profile-cards-with-custom-organization-specific-properties","user-profiles","organizational-data-service","copilot-connectors"]
controls:
  - governs: "Whether Division, Role, Employee number, Employee type and Cost center show on profile cards"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Org settings > Services > People settings > Profile card > Contact info"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/customize-profile-cards"
    api: null
    note: "Hidden by default. Global Administrator or People Administrator. Hiding removes a property from cards only, not from the profile."
  - governs: "Which Microsoft Entra ID custom extension attributes show on profile cards"
    scope: "tenant"
    ui: null
    api:
      kind: "graph"
      call: "POST /v1.0/admin/people/profileCardProperties"
      docs: "https://learn.microsoft.com/graph/add-properties-profilecard"
    note: "Existing control for CustomAttribute1 to CustomAttribute15 and some Entra attributes; does not cover the five new properties. The request body sets directoryPropertyName and isVisible."
  - governs: "Which source wins when several supply the same profile property"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Data management > Microsoft 365 Organizational Data Service > Settings > Data prioritization > Edit data prioritization"
      docs: "https://learn.microsoft.com/microsoft-365-apps/org-data-service/manage/manage-data-precedence"
    api:
      kind: "graph"
      call: "PATCH /v1.0/admin/people/profilePropertySettings/{profilePropertySettingId}"
      docs: "https://learn.microsoft.com/graph/api/profilepropertysetting-update"
    note: "The request body sets prioritizedSourceUrls. By default Microsoft Entra data takes precedence over Organizational Data Service."
  - governs: "Which people data connectors feed HR data into Microsoft 365 profiles"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Connectors > Your Connections > connector > Delete"
      docs: "https://learn.microsoft.com/graph/peopleconnectors"
    api:
      kind: "graph"
      call: "DELETE /v1.0/external/connections/{connectionsId}"
      docs: "https://learn.microsoft.com/graph/api/externalconnectors-externalconnection-delete"
    note: "Removes the connector; Microsoft says deletion can take time to apply everywhere."
confidence: "high"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-02-18T00:00:38"
changes:
  - date: "2026-12-07"
    note: "New briefing: the five HR properties, their admin centre switch, the data sources behind them and the precedence and connector controls."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 69 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-07"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 69
  confirmed: 64
  unconfirmed: 2
  contradicted: 3
  attempts: 1
  hash: "bd8d082245b02e8645d35fdb6b6063c7"
---

## What's changing

Administrators can add five more HR properties to Microsoft 365 profile cards: **Division**, **Role**, **Employee number**, **Employee type** and **Cost center**. Microsoft's page on [customising profile cards](https://learn.microsoft.com/microsoft-365/admin/manage/customize-profile-cards) lists them as optional properties alongside User principal name, Alias, Fax and the address fields. They are hidden by default, and an administrator shows or hides each one in the Microsoft 365 admin center under **Settings > Org settings > People settings > Profile card > Contact info**. A change can take up to 24 hours to reach the cards.

The values come from the Microsoft 365 profile, which Microsoft says can be populated from Microsoft Entra ID, Organizational data in Microsoft 365, Microsoft 365 Copilot connectors for people data and user-provided details. The roadmap item describes this as ingesting the properties "from external sources like HR systems". The Microsoft 365 Organizational Data Service attribute reference maps its reserved attributes `Microsoft_CostCenter`, `Microsoft_Division`, `Microsoft_EmploymentType` and `Microsoft_EmployeeID` to fields of the Microsoft 365 user profile.

The roadmap item says the properties show in the Contact Information section of the card. The Learn page says that, when enabled, they appear in the **Profile** tab of profile cards in Outlook Web, Outlook for Windows, Teams, the Microsoft Copilot app and the People Companion app, both on a user's own card and on colleagues' cards. The roadmap item lists Outlook on the web only.

The roadmap item is marked Launched, with a target of January CY2026, for general availability in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

Many organisations have shown cost centre or employee type on profile cards by copying HR data into a Microsoft Entra ID extension attribute and exposing it through the profile card API. These built-in properties give the same result from a switch in the admin centre, fed by the organisation's HR data path, so the decision moves from "how do we get this onto the card" to "should everyone see it". Microsoft's own page on custom attributes warns that profile card attributes are added for all users and asks for precautions against exposing sensitive data; employee type and cost centre are the kind of data some HR and works council agreements restrict.

If nobody acts, the five properties stay hidden on profile cards. That does not mean the data is unused: Microsoft states that hiding a property does not delete the underlying data from Microsoft 365 profiles or stop it appearing in other Microsoft 365 experiences, and that people data brought in through a Copilot connector is visible to all users in the tenant by default. The decision about what HR data enters the profile matters more than the profile card switch.

## Risk assessment

**Data exposure**
- Turning on a property shows it to colleagues who open the card as well as to the person it describes. Microsoft documents the switch per property, so each of Division, Role, Employee number, Employee type and Cost center can be judged separately.
- Hiding a property removes it from the card only. The data stays in the Microsoft 365 profile and can still appear in other Microsoft 365 experiences; to remove it, delete it at the source system.
- People data brought in through a Copilot connector is visible to all users in the tenant by default and is stored in each user's Exchange Online mailbox. The Organizational Data Service guidance says to avoid uploading sensitive personal data.

**Security & identity**
- The profile card settings need the Global Administrator or People Administrator role; Global Readers can view them read-only. Using People Administrator keeps this task off Global Administrator accounts.
- Microsoft states that Copilot connectors for people data comply with Microsoft Purview Information Barriers.

**Autonomy & actions**
- No change: the feature displays profile data and takes no actions.

**Change & support**
- Where several sources supply the same property, profile source precedence decides which value shows. By default Microsoft Entra data takes precedence over Organizational Data Service, so an HR import can appear to have no effect until precedence is changed.
- Users who see a wrong value cannot fix it on the card when it comes from HR. Microsoft's route is for the user to export their profile card data, find the source ID and ask an administrator to correct the source system, which adds tickets for the HR data owner.

## Cost and licensing

**Licence.** The [profile card settings page](https://learn.microsoft.com/microsoft-365/admin/manage/customize-profile-cards) lists the Global Administrator or People Administrator role as the only prerequisite and names no licence. For the data path, the [Organizational Data Service get-started page](https://learn.microsoft.com/microsoft-365-apps/org-data-service/get-started) lists "at least one Exchange Online license in the tenant" as the licensing requirement for Microsoft 365 Profile.

**Meter.** None is documented for the profile card setting. For HR data brought in through a synced Copilot connector, the [connector prerequisites page](https://learn.microsoft.com/microsoft-365/copilot/connectors/prerequisites) states that indexing synced connector data incurs no extra cost for tenants with Microsoft 365 licences.

**Indirect costs.** Admin and HR time to map source fields to profile attributes, keep imports current (Microsoft recommends refreshing organisational data regularly, for example weekly), set source precedence and handle correction requests.

## Scope

- **Users:** everyone who opens a profile card in the apps the Learn page lists (Outlook Web, Outlook for Windows, Teams, Microsoft Copilot app, People Companion app). The roadmap record lists the Web platform.
- **Roles:** Global Administrator or People Administrator for the profile card settings; Global Administrator or Organizational Data Source Administrator for Organizational Data Service; the people connectors page names Global Administrator and Copilot Administrator for people connectors, while the connector prerequisites page names the AI administrator role for deploying Copilot connectors.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Prerequisites:** the values must exist in the Microsoft 365 profile, for example from an Organizational Data Service import or a people data connector. Connector data is ignored for accounts without an Exchange Online mailbox.
- **Rollout:** marked Launched; general availability.

## Governance guidance

### Before rollout
- Agree with HR, privacy and any works council which of Division, Role, Employee number, Employee type and Cost center every colleague may see on profile cards.
- Confirm where each value will come from: an Organizational Data Service import or a people data connector, and which source wins under data prioritisation in Organizational Data Service.
- List the tenant's existing profile card properties with the profile card API and note any extension attribute already labelled as cost centre or division, so you can decide whether to keep it beside the new property.

### At rollout
- Turn on only the agreed properties at Settings > Org settings > Services > People settings > Profile card > Contact info, signed in as a People Administrator.
- Allow up to 24 hours, then check a few cards in Outlook on the web and Teams for the expected values.
- Tell users that HR-sourced values are corrected at source, and how to export their profile card data to find a property's source ID.

### After rollout
- Schedule regular HR data refreshes so cost centre and employee type do not go stale.
- Remove a property by hiding it and deleting the data at source, and delete a people data connector that should no longer feed profiles.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Division, Role, Employee number, Employee type and Cost center show on profile cards</strong><br><small>Tenant</small><br><small class="controls__note">Hidden by default. Global Administrator or People Administrator. Hiding removes a property from cards only, not from the profile.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Org settings › Services › People settings › Profile card › Contact info <a href="https://learn.microsoft.com/microsoft-365/admin/manage/customize-profile-cards" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which Microsoft Entra ID custom extension attributes show on profile cards</strong><br><small>Tenant</small><br><small class="controls__note">Existing control for CustomAttribute1 to CustomAttribute15 and some Entra attributes; does not cover the five new properties. The request body sets directoryPropertyName and isVisible.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/admin/people/profileCardProperties</code> <a href="https://learn.microsoft.com/graph/add-properties-profilecard" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which source wins when several supply the same profile property</strong><br><small>Tenant</small><br><small class="controls__note">The request body sets prioritizedSourceUrls. By default Microsoft Entra data takes precedence over Organizational Data Service.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Data management › Microsoft 365 Organizational Data Service › Settings › Data prioritization › Edit data prioritization <a href="https://learn.microsoft.com/microsoft-365-apps/org-data-service/manage/manage-data-precedence" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/admin/people/profilePropertySettings/{profilePropertySettingId}</code> <a href="https://learn.microsoft.com/graph/api/profilepropertysetting-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which people data connectors feed HR data into Microsoft 365 profiles</strong><br><small>Tenant</small><br><small class="controls__note">Removes the connector; Microsoft says deletion can take time to apply everywhere.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Connectors › Your Connections › connector › Delete <a href="https://learn.microsoft.com/graph/peopleconnectors" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>DELETE /v1.0/external/connections/{connectionsId}</code> <a href="https://learn.microsoft.com/graph/api/externalconnectors-externalconnection-delete" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The profile card switch decides display only. Microsoft states that hiding a property does not delete the data from Microsoft 365 profiles or stop it appearing in other Microsoft 365 experiences, so the import and connector rows are the controls over what data is held at all.

The profile card settings need Global Administrator or People Administrator; the Learn page for data precedence in Organizational Data Service says it applies to Microsoft 365 Global Administrator, while the Graph reference names People Administrator as the least privileged role for updating precedence. Microsoft Learn documents no Microsoft Graph or PowerShell operation for showing the five new properties at the time of writing (December 2026): the profile card API accepts only the listed Entra ID attributes and CustomAttribute1 to CustomAttribute15. See [User profiles](/concepts/user-profiles/), [Microsoft 365 Organizational Data Service](/concepts/organizational-data-service/) and [Copilot connectors](/concepts/copilot-connectors/).

## Open questions

- Which source attributes populate **Role** and **Employee number** on the card? The Organizational Data Service attribute reference maps cost centre, division, employment type and employee ID, but does not name Role or Employee number. Watch the [attribute reference](https://learn.microsoft.com/microsoft-365-apps/org-data-service/import/orgdata-attributes).
- Do the properties appear in the Contact Information section, as the roadmap item says, or the Profile tab, as the Learn page says?
- Does "Outlook for Windows" on the Learn page include classic Outlook, given that the Graph profile card customisation page says its customisations do not apply to Win32 apps?
- Will the Microsoft Graph profileCardProperty API gain these five properties so the setting can be scripted? Watch the profileCardProperty reference.
- Can visibility be limited to some viewers, or is each property shown to the whole organisation once enabled?

<!-- rationale
risk: Low. The new properties are hidden by default and appear only after a Global Administrator or People Administrator turns them on; the exposure to weigh is that colleagues then see them on each other's cards.
cost: Low. The profile card settings page names admin roles and no licence; the cost shown is admin time to bring HR data in through Microsoft 365 Organizational Data Service or a people data connector.
impact: Low. Nothing changes on profile cards until an administrator shows a property; after that, users who open profile cards in Outlook, Teams and the other listed apps see the extra fields.
-->

<!-- verifier-findings (2026-12-07, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters: opening sentence / behaviour: Many organizations have previously displayed cost centre or employee type by copying HR data to Entra extension attributes. | Found: Searched: organizations used profile cards cost center employee type extension attributes history; profile card customization organizations previously extension attributes employee type cost centre. Read add-properties-profilecard: a Cost center example, not evidence of widespread past use. | Fix: Replace the opening sentence with: 'Microsoft documents exposing an Entra extension attribute on profile cards with the display name Cost center through the profile card API.' Cite https://learn.microsoft.com/graph/add-properties-profilecard.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The feature takes no actions. | Found: Searched: profile card optional properties displays data actions automation. Read customize-profile-cards and the roadmap description; they document display changes but do not state the blanket no-actions assertion. | Fix: Replace 'No change: the feature displays profile data and takes no actions' with 'The documented change is the display of additional profile properties.'
- [contradicted, blocker] Open questions: attribute mapping / absence: The Organizational Data Service attribute reference does not name Role. | Found: Microsoft_JobDiscipline | positions -> positionDetail -> role | FunctionType | Fix: Remove Role from this absence: replace the first Open questions bullet with 'Which source attribute populates Employee number on the card? The Organizational Data Service reference maps Microsoft_EmployeeID to positions->positionDetail->employeeid, but does not explicitly identify the card label Employee number.' Keep its existing attribute-reference link. | Source: https://learn.microsoft.com/microsoft-365-apps/org-data-service/import/orgdata-attributes
- [contradicted, blocker] Governance controls: paragraph after table / applicability: The import and connector rows are controls over what profile data is held at all. | Found: The data precedence you assign only impacts the returned value in Microsoft 365 services and non-Microsoft services when there are different values for the same attribute from different sources. | Fix: Replace the paragraph after the table with: 'The profile card switch decides display only. Hiding a property does not delete the data from Microsoft 365 profiles or stop it appearing in other Microsoft 365 experiences. Source precedence changes which value is returned when sources disagree; it does not remove the underlying profile data.' The table has a precedence row, not an import-removal row. | Source: https://learn.microsoft.com/microsoft-365-apps/org-data-service/manage/manage-data-precedence
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: visibility path / admin-path: The prose gives Settings > Org settings > People settings > Profile card > Contact info. | Found: On the Org settings page, find the Services tab (the list of service-specific settings). Select People settings from the list of services. | Fix: Use the same full path as the table: Settings > Org settings > Services > People settings > Profile card > Contact info. The cited people-settings page supplies Services; the profile-card page supplies the last steps. | Source: https://learn.microsoft.com/microsoft-365/admin/manage/people-settings-in-microsoft-365-admin-center
- [supported, minor] controls[2].ui; Governance controls: row 3 / admin-path: Precedence is configured at Settings > Viva > Data management > Microsoft 365 Organizational Data Service > Settings > Data prioritization > Edit data prioritization. | Found: On the left, select Settings. Under Data prioritization, select Edit data prioritization. ... Use the arrows in the table to re-order the list of connectors | Fix: Keep the path, whose first steps are documented in the already cited get-started page. Add to the row note: 'In the opened table, use the arrows to reorder sources.' This completes the route to the deciding control documented at https://learn.microsoft.com/microsoft-365-apps/org-data-service/manage/manage-data-precedence. | Source: https://learn.microsoft.com/microsoft-365-apps/org-data-service/manage/manage-data-precedence
- [contradicted, minor] Governance guidance: Before rollout; Governance controls / consistency: The checklist's instruction to list current profile-card properties is represented in the controls table. | Found: Checklist: 'List the tenant's existing profile card properties with the profile card API'. The table's extension-attribute API is POST /v1.0/admin/people/profileCardProperties, which adds rather than lists properties. | Fix: The Before rollout step for listing existing profile-card properties has no corresponding table row. Remove that checklist step rather than adding an unrequested control row.
-->
