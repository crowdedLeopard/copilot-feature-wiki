---
kind: "concept"
title: "User profiles: what Microsoft 365 holds about each person, and who decides what colleagues see"
slug: "user-profiles"
summary: "The profile data Microsoft 365 keeps about each person, in the Microsoft 365 profile and the SharePoint user profile. Administrators use it to decide which attributes profile cards show, which source wins and which custom properties search can find."
created: "2026-11-29"
updated: "2026-11-29"
version: 2
tags: ["user-profiles","privacy","sharepoint","microsoft-graph","entra-id","people-skills","copilot-search"]
covers: []
sources:
  - title: "Enriching and customizing your organization's profile cards"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/customize-profile-cards"
    kind: "learn"
  - title: "Add or remove custom attributes on a profile card using the profile card API"
    url: "https://learn.microsoft.com/graph/add-properties-profilecard"
    kind: "learn"
  - title: "profile resource type"
    url: "https://learn.microsoft.com/graph/api/resources/profile?view=graph-rest-beta"
    kind: "learn"
  - title: "Manage data precedence for organizational data"
    url: "https://learn.microsoft.com/microsoft-365-apps/org-data-service/manage/manage-data-precedence"
    kind: "learn"
  - title: "Update profilePropertySetting"
    url: "https://learn.microsoft.com/graph/api/profilepropertysetting-update"
    kind: "learn"
  - title: "User profile synchronization"
    url: "https://learn.microsoft.com/sharepoint/user-profile-sync"
    kind: "learn"
  - title: "Add and edit user profile properties in SharePoint"
    url: "https://learn.microsoft.com/sharepoint/add-and-edit-user-profile-properties"
    kind: "learn"
  - title: "Manage user profiles in the SharePoint admin center"
    url: "https://learn.microsoft.com/sharepoint/manage-user-profiles"
    kind: "learn"
  - title: "Bulk update custom user profile properties for SharePoint Online"
    url: "https://learn.microsoft.com/sharepoint/dev/solution-guidance/bulk-user-profile-update-api-for-sharepoint-online"
    kind: "learn"
  - title: "Delete personCertification"
    url: "https://learn.microsoft.com/graph/api/personcertification-delete?view=graph-rest-beta"
    kind: "learn"
  - title: "Remove-MgBetaUserProfileCertification"
    url: "https://learn.microsoft.com/powershell/module/microsoft.graph.beta.people/remove-mgbetauserprofilecertification?view=graph-powershell-beta"
    kind: "learn"
  - title: "People and workplace intelligence in Microsoft Graph"
    url: "https://learn.microsoft.com/graph/social-intel-concept-overview"
    kind: "learn"
  - title: "Overview of People Skills"
    url: "https://learn.microsoft.com/copilot/manage/people-skills-overview"
    kind: "learn"
  - title: "BrowserAddProfileEnabled"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/browseraddprofileenabled"
    kind: "learn"
  - title: "Removal of an individual certification from a user's Microsoft 365 profile (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/personcertification-delete"
    kind: "learn"
related: ["organizational-data-service","group-policy","microsoft-teams-badges-in-profile-card-in-teams","m365-copilot-m365-copilot-search-supports-sharepoint-online-custom-properties-search","m365-copilot-people-skills-expanded-ai-inferencing-for-e3-e5-users","viva-feature-access-management"]
controls:
  - governs: "Which optional Entra attributes profile cards show, such as user principal name, alias and fax"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Org settings > People settings > Profile card > Contact info"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/customize-profile-cards"
    api:
      kind: "graph"
      call: "POST /v1.0/admin/people/profileCardProperties"
      docs: "https://learn.microsoft.com/graph/add-properties-profilecard"
    note: "Global Administrator or People Administrator. The request body sets directoryPropertyName. Up to 24 hours to apply."
  - governs: "Which Microsoft Entra custom extension attributes appear on every user's profile card"
    scope: "tenant"
    ui: null
    api:
      kind: "graph"
      call: "POST /v1.0/admin/people/profileCardProperties"
      docs: "https://learn.microsoft.com/graph/add-properties-profilecard"
    note: "The request body sets directoryPropertyName to CustomAttribute1 to CustomAttribute15, one at a time. Removed with DELETE on the same collection."
  - governs: "Which source supplies the value in the Microsoft 365 User Profile when sources overlap (data precedence)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Microsoft 365 Organizational Data Service > Settings > Data prioritization > Edit data prioritization"
      docs: "https://learn.microsoft.com/microsoft-365-apps/org-data-service/manage/manage-data-precedence"
    api:
      kind: "graph"
      call: "PATCH /v1.0/admin/people/profilePropertySettings/{profilePropertySettingId}"
      docs: "https://learn.microsoft.com/graph/api/profilepropertysetting-update"
    note: "The request body sets prioritizedSourceUrls. People Administrator is the least privileged role for the API."
  - governs: "Default privacy setting of a custom SharePoint profile property and whether users may override it"
    scope: "tenant"
    ui:
      surface: "SharePoint admin center"
      path: "More features > User profiles > Open > People > Manage User Properties > New Property > Policy Settings > Default Privacy Setting"
      docs: "https://learn.microsoft.com/sharepoint/add-and-edit-user-profile-properties"
    api: null
    note: "Set with the User can override box. Microsoft documents no remote API for creating custom properties."
  - governs: "Whether searches return all user profiles matching a custom property's value (Indexed)"
    scope: "tenant"
    ui:
      surface: "SharePoint admin center"
      path: "More features > User profiles > Open > People > Manage User Properties > New Property > Search Settings > Indexed"
      docs: "https://learn.microsoft.com/sharepoint/add-and-edit-user-profile-properties"
    api: null
    note: "Alias, in the same section, is available only when the Default Privacy Setting is Everyone."
  - governs: "Whether users can edit the value of a custom SharePoint profile property"
    scope: "tenant"
    ui:
      surface: "SharePoint admin center"
      path: "More features > User profiles > Open > People > Manage User Properties > New Property > Allow users to edit values for this property"
      docs: "https://learn.microsoft.com/sharepoint/add-and-edit-user-profile-properties"
    api: null
    note: "Properties editable by end users cannot be loaded through the bulk import API."
  - governs: "Bulk import of custom SharePoint profile property values from an external source"
    scope: "tenant"
    ui: null
    api:
      kind: "other"
      call: "Office365Tenant.QueueImportProfileProperties(<idType>, <sourceDataIdProperty>, <propertyMap>, <sourceUri>)"
      docs: "https://learn.microsoft.com/sharepoint/dev/solution-guidance/bulk-user-profile-update-api-for-sharepoint-online"
    note: "CSOM method, callable from .NET or PowerShell. The target properties must already exist."
  - governs: "Removal of an individual certification from a user's Microsoft 365 profile"
    scope: "user"
    ui: null
    api:
      kind: "graph"
      call: "DELETE /beta/users/{userId}/profile/certifications/{id}"
      docs: "https://learn.microsoft.com/graph/api/personcertification-delete"
    note: "Beta. Delegated User.ReadWrite or User.ReadWrite.All. The REST reference says application permissions are unsupported; the PowerShell reference lists application User.ReadWrite.All. The references disagree."
confidence: "medium"
dependents: 7
changes:
  - date: "2026-11-29"
    note: "New page: what the Microsoft 365 and SharePoint user profiles hold, where the data comes from, and the controls over profile cards, precedence and custom properties."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 86 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected: removed the claim that a custom SharePoint property stays empty unless imported; the privacy path now ends at Default Privacy Setting; the certification-removal note records that the REST and PowerShell references disagree on application permissions."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 83 statements contradicted, 0 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-11-29"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 83
  confirmed: 82
  unconfirmed: 0
  contradicted: 1
  attempts: 2
  hash: "1a3d2ea5d9fa5acb6ae31c120d8c08b1"
---

## What it is

A user profile is the descriptive data Microsoft 365 holds about each person in the tenant: name, job title, department, manager and phone numbers, and optional details such as awards, certifications, skills and custom properties. Profile cards in Outlook, Teams and the Microsoft Copilot app show it to colleagues, and SharePoint search can return people whose profiles match an indexed property.

### Two stores administrators meet

| Store | What it holds | How data arrives |
|---|---|---|
| Microsoft 365 profile (the Microsoft Graph `profile` resource, in beta) | Properties descriptive of a user, such as anniversaries, awards, certifications, languages, positions, projects and skills | Microsoft Entra ID, organisational data in Microsoft 365, Copilot connectors for people data, and details users supply |
| SharePoint user profile (the User Profile Application, UPA) | A predetermined set of Entra attributes, plus custom properties an administrator creates | Entra ID syncs the fixed set; custom property values are loaded through a bulk import API |

Profile card properties map to attributes in the Microsoft 365 profile resource. Where several sources supply the same attribute, profile source precedence decides which value Microsoft 365 returns; it is set in the Microsoft 365 Organizational Data Service, explained at [/concepts/organizational-data-service/](/concepts/organizational-data-service/).

In SharePoint, the properties the UPA sync copies from Entra ID are not configurable. Administrators can add custom properties (Microsoft's examples are languages spoken, emergency contact info and sales account), which are not synced back to Entra ID. Each custom property has a default privacy setting, an option letting users edit it, and search settings: **Indexed** makes searches return all profiles matching the property's value.

### The other sense: Microsoft Edge browser profiles

Microsoft Edge uses "profile" for a browser profile, which is a different thing: Edge policies such as BrowserAddProfileEnabled decide whether users can create new profiles with **Add profile**. Those policies are outside this page; see [/concepts/group-policy/](/concepts/group-policy/) and the Edge briefings listed below.

## Why it matters

The profile is where personal data becomes visible across the organisation. Custom profile card attributes are added for all users in the organisation, and Microsoft warns that this calls for precautions against accidental exposure of sensitive data. A custom SharePoint property marked **Indexed** makes people findable by its value. Features that surface people data, such as [People Skills inferencing](/features/m365-copilot-people-skills-expanded-ai-inferencing-for-e3-e5-users/) or [Copilot Search by custom profile properties](/features/m365-copilot-m365-copilot-search-supports-sharepoint-online-custom-properties-search/), make whatever the profile already holds easier to find.

Hiding is not deleting. Hiding a property removes it from profile cards but leaves the data in Microsoft 365 profiles and does not stop it appearing in other Microsoft 365 experiences; to delete it, an administrator removes it in the source system. Which source that is depends on precedence: with precedence assigned to organisational data, a profile card returns the uploaded HR value rather than the Entra ID value.

## Cost and licensing

A separate licence or meter for the user profile itself: Not yet documented.

Two licensing conditions touch the SharePoint profile. Changes reach the User Profile Application only for users who are enabled and licensed. In tenants with a Microsoft 365 Education subscription, profiles are not created for new accounts by default: a basic stub profile is created when the user first accesses SharePoint. Bulk import files and their logs sit in document libraries and consume that site's storage. Licensing for features that read the profile, such as People Skills, is on their own pages.

## Risks and limits

- **Fixed sync set.** UPA sync is limited to a preconfigured set of Entra attributes, and custom properties from Active Directory or Entra ID are not synchronised with SharePoint.
- **Overwrites.** For the default synced properties, values are overwritten to align with Entra ID, so edits made only in SharePoint are lost.
- **Disabled accounts.** Accounts with sign-in blocked, or disabled accounts synced from on-premises Active Directory, are not processed by UPA sync, so their SharePoint profiles go stale.
- **Editable properties cannot be bulk imported.** Importing into a property marked editable by end users raises an exception. Letting users edit a property rules out keeping it in step with an HR system through the bulk API.
- **Permanent choices.** A property created as string (Multi Value) stays multi-valued; the Type element cannot be edited, so fixing either means deleting and recreating the property.
- **Alias needs Everyone.** The Alias option is available only when the Default Privacy Setting is Everyone.
- **Defaults cannot be hidden.** Name, email, chat, work phone, mobile, work location, company, job title, department and business address show on profile cards when data is available, and administrators cannot hide them.
- **Custom card attributes are not searchable**, and changes to profile card properties take up to 24 hours to show.
- **Desktop apps differ.** Profile card customisations made through Microsoft Graph do not apply to Win32 apps such as Outlook and Office desktop clients, which use registry keys.
- **Beta API.** The Graph `profile` resource that holds awards, certifications and skills is in beta, and Microsoft does not support beta APIs in production applications.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which optional Entra attributes profile cards show, such as user principal name, alias and fax</strong><br><small>Tenant</small><br><small class="controls__note">Global Administrator or People Administrator. The request body sets directoryPropertyName. Up to 24 hours to apply.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Org settings › People settings › Profile card › Contact info <a href="https://learn.microsoft.com/microsoft-365/admin/manage/customize-profile-cards" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/admin/people/profileCardProperties</code> <a href="https://learn.microsoft.com/graph/add-properties-profilecard" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which Microsoft Entra custom extension attributes appear on every user's profile card</strong><br><small>Tenant</small><br><small class="controls__note">The request body sets directoryPropertyName to CustomAttribute1 to CustomAttribute15, one at a time. Removed with DELETE on the same collection.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/admin/people/profileCardProperties</code> <a href="https://learn.microsoft.com/graph/add-properties-profilecard" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which source supplies the value in the Microsoft 365 User Profile when sources overlap (data precedence)</strong><br><small>Tenant</small><br><small class="controls__note">The request body sets prioritizedSourceUrls. People Administrator is the least privileged role for the API.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Microsoft 365 Organizational Data Service › Settings › Data prioritization › Edit data prioritization <a href="https://learn.microsoft.com/microsoft-365-apps/org-data-service/manage/manage-data-precedence" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/admin/people/profilePropertySettings/{profilePropertySettingId}</code> <a href="https://learn.microsoft.com/graph/api/profilepropertysetting-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Default privacy setting of a custom SharePoint profile property and whether users may override it</strong><br><small>Tenant</small><br><small class="controls__note">Set with the User can override box. Microsoft documents no remote API for creating custom properties.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>More features › User profiles › Open › People › Manage User Properties › New Property › Policy Settings › Default Privacy Setting <a href="https://learn.microsoft.com/sharepoint/add-and-edit-user-profile-properties" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether searches return all user profiles matching a custom property's value (Indexed)</strong><br><small>Tenant</small><br><small class="controls__note">Alias, in the same section, is available only when the Default Privacy Setting is Everyone.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>More features › User profiles › Open › People › Manage User Properties › New Property › Search Settings › Indexed <a href="https://learn.microsoft.com/sharepoint/add-and-edit-user-profile-properties" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users can edit the value of a custom SharePoint profile property</strong><br><small>Tenant</small><br><small class="controls__note">Properties editable by end users cannot be loaded through the bulk import API.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>More features › User profiles › Open › People › Manage User Properties › New Property › Allow users to edit values for this property <a href="https://learn.microsoft.com/sharepoint/add-and-edit-user-profile-properties" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Bulk import of custom SharePoint profile property values from an external source</strong><br><small>Tenant</small><br><small class="controls__note">CSOM method, callable from .NET or PowerShell. The target properties must already exist.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>API</strong><br><code>Office365Tenant.QueueImportProfileProperties(&lt;idType&gt;, &lt;sourceDataIdProperty&gt;, &lt;propertyMap&gt;, &lt;sourceUri&gt;)</code> <a href="https://learn.microsoft.com/sharepoint/dev/solution-guidance/bulk-user-profile-update-api-for-sharepoint-online" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Removal of an individual certification from a user's Microsoft 365 profile</strong><br><small>User</small><br><small class="controls__note">Beta. Delegated User.ReadWrite or User.ReadWrite.All. The REST reference says application permissions are unsupported; the PowerShell reference lists application User.ReadWrite.All. The references disagree.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>DELETE /beta/users/{userId}/profile/certifications/{id}</code> <a href="https://learn.microsoft.com/graph/api/personcertification-delete" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

**Roles.** Profile card settings in the Microsoft 365 admin center need Global Administrator or People Administrator. Delegated Graph calls on profileCardProperty need the signed-in user to hold a Tenant Administrator role, and the PowerShell commands need the PeopleSettings.ReadWrite.All permission. For updating profilePropertySetting, People Administrator is the least privileged role; the admin centre steps for data prioritization are marked as applying to Global Administrator. SharePoint user profile settings are for SharePoint Administrators and above.

**How they interact.** Precedence decides which value a profile shows, visibility decides whether a profile card shows it, and neither deletes data from its source. The SharePoint privacy, edit and search settings apply to SharePoint custom properties, not to Entra attributes on profile cards. Custom SharePoint properties have no remote API for creation, so that step is manual in each tenant. Users can export their profile card data to see the source ID behind each property, which tells the administrator which system to correct.

## What to check

- Review which optional properties are switched on under People settings > Profile card > Contact info.
- List the tenant's profile card properties and confirm that no custom extension attribute shown on cards holds sensitive data.
- Open Manage User Properties in the SharePoint admin center and check each custom property's default privacy setting, User can override and Indexed options.
- Confirm which custom properties users may edit and which an HR import maintains, since one property cannot be both.
- Check the data prioritization order in the Organizational Data Service settings.
- Look for awards and certifications in users' Microsoft 365 profiles before features show them more widely.

## Open questions

- Which audit events record changes to profile card settings, SharePoint custom properties or data precedence?
- Does a custom property's SharePoint default privacy setting limit what Copilot Search returns about it?
- Is there a tenant setting that stops users adding awards, certifications or skills to their own Microsoft 365 profile?
- When will the Graph `profile` resource reach v1.0?

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance controls: Roles / role: The PowerShell commands for profile card properties need PeopleSettings.ReadWrite.All. | Found: The get commands require the PeopleSettings.Read.All permission. The new command requires the PeopleSettings.ReadWrite.All permission. The update command requires the PeopleSettings.ReadWrite.All permission. | Fix: Replace 'and the PowerShell commands need the PeopleSettings.ReadWrite.All permission' with 'and the PowerShell commands that add, update or remove profile card properties need the PeopleSettings.ReadWrite.All permission'. This narrows the requirement to the operations Microsoft documents as needing write access. | Source: https://learn.microsoft.com/graph/add-properties-profilecard
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].ui / admin-path: Data precedence is configured in Microsoft 365 admin center under Microsoft 365 Organizational Data Service > Settings > Data prioritization > Edit data prioritization. | Found: On the left, select Settings. Under Data prioritization, select Edit data prioritization. Use the arrows in the table to re-order the list of connectors based on how you'd like to prioritize the data. | Fix: Keep the supported path, which ends on the correct page, and append to controls[2].note: 'Use the arrows in the table to re-order the list of connectors.' Repeat the note in the rendered table. | Source: https://learn.microsoft.com/microsoft-365-apps/org-data-service/manage/manage-data-precedence
- [supported, minor] What it is: paragraph after Two stores; summary; Governance controls: How they interact / behaviour: When sources supply overlapping attributes, profile source precedence decides which value Microsoft 365 returns. | Found: The work position information, such as job title, on the profile card will show the value provided by the highest precedence source that has a value for this property. For multivalue data like email address and phone, the data from all sources is provided on the API | Fix: Narrow the sentence after Two stores to: 'For single-valued profile data such as job title, source precedence decides which source's value Microsoft 365 returns; for multi-valued email addresses and phone numbers, values from all sources are returned in precedence order, except exact duplicates.' In How they interact, replace 'Precedence decides which value a profile shows' with 'For single-valued data, precedence decides which source's value a profile shows'. | Source: https://learn.microsoft.com/graph/social-intel-concept-overview
-->
