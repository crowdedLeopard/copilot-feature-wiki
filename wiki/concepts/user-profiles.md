---
kind: "concept"
title: "User profiles: what Microsoft 365 holds about each person, and who decides what colleagues see"
slug: "user-profiles"
summary: "The profile data Microsoft 365 keeps about each person, in the Microsoft 365 profile and the SharePoint user profile. Administrators use it to decide which attributes profile cards show, which source wins and which custom properties search can find."
created: "2026-11-29"
updated: "2026-12-16"
version: 4
tags: ["user-profiles","privacy","sharepoint","microsoft-graph","entra-id","people-skills","copilot-search","microsoft-edge"]
covers: []
sources:
  - title: "Enriching and customizing your organization's profile cards"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/customize-profile-cards"
    kind: "learn"
  - title: "Add or remove custom attributes on a profile card using the profile card API"
    url: "https://learn.microsoft.com/graph/add-properties-profilecard"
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
  - title: "Bulk update custom user profile properties for SharePoint Online"
    url: "https://learn.microsoft.com/sharepoint/dev/solution-guidance/bulk-user-profile-update-api-for-sharepoint-online"
    kind: "learn"
  - title: "profile resource type"
    url: "https://learn.microsoft.com/graph/api/resources/profile?view=graph-rest-beta"
    kind: "learn"
  - title: "Delete personCertification"
    url: "https://learn.microsoft.com/graph/api/personcertification-delete?view=graph-rest-beta"
    kind: "learn"
  - title: "Microsoft Edge Browser Policy Documentation BrowserAddProfileEnabled"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/browseraddprofileenabled"
    kind: "learn"
related: ["organizational-data-service","group-policy","viva-feature-access-management","outlook-new-third-party-enriched-properties-available-for-customizing-profile-cards","m365-copilot-m365-copilot-search-supports-sharepoint-online-custom-properties-search","m365-copilot-people-skills-expanded-ai-inferencing-for-e3-e5-users","microsoft-teams-assistant-field-visibility-in-organization-view"]
controls:
  - governs: "Which optional properties profile cards show, such as division, cost center, user principal name, alias and fax"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Org settings > People settings > Profile card > Contact info"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/customize-profile-cards"
    api:
      kind: "graph"
      call: "POST /v1.0/admin/people/profileCardProperties"
      docs: "https://learn.microsoft.com/graph/add-properties-profilecard"
    note: "Global Administrator or People Administrator. The request body sets directoryPropertyName; the API covers UserPrincipalName, Fax, StreetAddress, PostalCode, StateOrProvince and Alias. Up to 24 hours to apply."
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
    note: "The request body sets prioritizedSourceUrls. People Administrator is the least privileged role for the API. In the UI, use the arrows in the table to re-order the list of connectors."
  - governs: "Default privacy setting of a custom SharePoint profile property and whether users may override it"
    scope: "tenant"
    ui:
      surface: "SharePoint admin center"
      path: "More features > User profiles > Open > People > Manage User Properties > New Property > Policy Settings"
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
      call: "Office365Tenant.QueueImportProfileProperties"
      docs: "https://learn.microsoft.com/sharepoint/dev/solution-guidance/bulk-user-profile-update-api-for-sharepoint-online"
    note: "CSOM method, callable from .NET or PowerShell. It needs property mapping information and the location of the data file; the target properties must already exist."
  - governs: "Removal of an individual certification from a user's Microsoft 365 profile"
    scope: "user"
    ui: null
    api:
      kind: "graph"
      call: "DELETE /beta/users/{userId}/profile/certifications/{id}"
      docs: "https://learn.microsoft.com/graph/api/personcertification-delete?view=graph-rest-beta"
    note: "Beta. Delegated User.ReadWrite is least privileged, User.ReadWrite.All higher; application permissions are not supported."
  - governs: "Whether users can create new Microsoft Edge browser profiles with Add profile (the other sense of profile)"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Enable profile creation from the Identity flyout menu or the Settings page"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/browseraddprofileenabled"
    api:
      kind: "other"
      call: "Registry value BrowserAddProfileEnabled (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/browseraddprofileenabled"
    note: "Enabled or not configured allows Add profile. Windows and macOS from version 77."
confidence: "medium"
dependents: 21
changes:
  - date: "2026-11-29"
    note: "New page: what the Microsoft 365 and SharePoint user profiles hold, where the data comes from, and the controls over profile cards, precedence and custom properties."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 86 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected: removed the claim that a custom SharePoint property stays empty unless imported; the privacy path now ends at Default Privacy Setting; the certification-removal note records that the REST and PowerShell references disagree on application permissions."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 83 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected: PeopleSettings.ReadWrite.All now applies only to PowerShell commands that add, update or remove card properties; precedence narrowed to single-valued data, multi-valued email and phone come from all sources; precedence row notes connector re-ordering."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 91 statements confirmed"
  - date: "2026-12-16"
    note: "Re-checked against Microsoft Learn: the optional profile card list now includes the HR properties, the certification removal note is updated to the current permissions table, and the Edge browser-profile policy has its own row."
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 100 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 98 statements not yet confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 109 statements not yet confirmed"
verification:
  status: "verified-with-gaps"
  date: "2027-01-02"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 109
  confirmed: 108
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "c628cbcbae63a965c70bb845aa48f606"
---

## What it is

A user profile is the descriptive data Microsoft 365 holds about each person in the tenant: name, job title, department, manager and phone numbers, and optional details such as awards, certifications and custom properties. Profile cards in Outlook, Teams and the Microsoft Copilot app show it to colleagues, and SharePoint search can return people whose profiles match an indexed property.

### Two stores administrators meet

| Store | What it holds | How data arrives |
|---|---|---|
| Microsoft 365 profile (the Microsoft Graph `profile` resource, in beta) | Properties descriptive of a user, such as anniversaries, education activities, awards and certifications | Microsoft Entra ID, organisational data in Microsoft 365, Microsoft 365 Copilot connectors for people data, and details users supply |
| SharePoint user profile (the User Profile Application, UPA) | A predetermined set of Entra attributes, plus custom properties an administrator creates | Entra ID syncs the fixed set; custom property values are loaded through a bulk import API |

Profile card properties map to attributes in the Microsoft 365 profile resource. When several sources supply overlapping data, profile source precedence decides which value Microsoft 365 returns. Precedence is set in the Microsoft 365 Organizational Data Service, explained at [/concepts/organizational-data-service/](/concepts/organizational-data-service/).

In SharePoint, the properties the UPA sync copies from Entra ID are not configurable. Administrators can add custom properties (Microsoft's examples are languages spoken, emergency contact info and sales account), which are not synced back to Entra ID. Each custom property has a default privacy setting, an option letting users edit it, and search settings: **Indexed** makes searches return all profiles matching the property's value.

### The other sense: Microsoft Edge browser profiles

Microsoft Edge uses "profile" for a browser profile, which is a different thing: the BrowserAddProfileEnabled policy decides whether users can create new profiles with **Add profile**. Edge policy management is outside this page; see [/concepts/group-policy/](/concepts/group-policy/).

## Why it matters

The profile is where personal data becomes visible across the organisation. Custom profile card attributes are added for all users in the organisation, and Microsoft warns that this calls for precautions against accidental exposure of sensitive data. A custom SharePoint property marked **Indexed** makes people findable by its value. Features that surface people data, such as [People Skills inferencing](/features/m365-copilot-people-skills-expanded-ai-inferencing-for-e3-e5-users/) or [Copilot Search by custom profile properties](/features/m365-copilot-m365-copilot-search-supports-sharepoint-online-custom-properties-search/), make whatever the profile already holds easier to find.

Hiding is not deleting. Hiding a property removes it from profile cards but leaves the data in Microsoft 365 profiles and does not stop it appearing in other Microsoft 365 experiences; to delete it, an administrator removes it in the source system. Which source that is depends on precedence: with precedence assigned to organisational data, a profile card returns the uploaded HR value rather than the Entra ID value.

## Cost and licensing

A separate licence or meter for the user profile itself: Not yet documented.

Two licensing conditions touch the SharePoint profile. Changes reach the User Profile Application only for users who are enabled and licensed. In tenants with a Microsoft 365 Education subscription, profiles are not created for new accounts by default: a basic stub profile is created when the user first accesses SharePoint. Bulk import files and their logs sit in document libraries and consume that site's storage. Licensing for features that read the profile, such as People Skills, is on their own pages.

## Risks and limits

- **Fixed sync set.** UPA sync is limited to a preconfigured set of properties, and custom properties from Active Directory or Entra ID are not synchronised with SharePoint.
- **Overwrites.** For the default synced properties, values are overwritten to align with Entra ID, so edits made only in SharePoint are lost.
- **Blocked and disabled accounts.** Accounts with sign-in blocked, or disabled accounts synced from on-premises Active Directory, are not processed by UPA sync, so their SharePoint profiles go stale.
- **Editable properties cannot be bulk imported.** Importing into a property marked editable by end users results in an exception. Letting users edit a property rules out keeping it in step with an HR system through the bulk API.
- **Permanent choices.** A property created as string (Multi Value) stays multi-valued, and the Type element cannot be edited, so fixing either means deleting and recreating the property.
- **Alias needs Everyone.** The Alias option is available only when the Default Privacy Setting is Everyone.
- **Defaults cannot be hidden.** Name, email, chat, work phone, mobile, work location, company, job title, department and business address show on profile cards when data is available, and administrators cannot hide them.
- **Custom card attributes are not searchable**, and changes to profile card properties take up to 24 hours to show.
- **Desktop apps differ.** Profile card customisations made through Microsoft Graph do not apply to Win32 apps such as Outlook and Office desktop clients, which use registry keys.
- **Beta API.** The Graph `profile` resource that holds awards and certifications is in beta, and Microsoft does not support beta APIs in production applications.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which optional properties profile cards show, such as division, cost center, user principal name, alias and fax</strong><br><small>Tenant</small><br><small class="controls__note">Global Administrator or People Administrator. The request body sets directoryPropertyName; the API covers UserPrincipalName, Fax, StreetAddress, PostalCode, StateOrProvince and Alias. Up to 24 hours to apply.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Org settings › People settings › Profile card › Contact info <a href="https://learn.microsoft.com/microsoft-365/admin/manage/customize-profile-cards" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/admin/people/profileCardProperties</code> <a href="https://learn.microsoft.com/graph/add-properties-profilecard" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which Microsoft Entra custom extension attributes appear on every user's profile card</strong><br><small>Tenant</small><br><small class="controls__note">The request body sets directoryPropertyName to CustomAttribute1 to CustomAttribute15, one at a time. Removed with DELETE on the same collection.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/admin/people/profileCardProperties</code> <a href="https://learn.microsoft.com/graph/add-properties-profilecard" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which source supplies the value in the Microsoft 365 User Profile when sources overlap (data precedence)</strong><br><small>Tenant</small><br><small class="controls__note">The request body sets prioritizedSourceUrls. People Administrator is the least privileged role for the API. In the UI, use the arrows in the table to re-order the list of connectors.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Microsoft 365 Organizational Data Service › Settings › Data prioritization › Edit data prioritization <a href="https://learn.microsoft.com/microsoft-365-apps/org-data-service/manage/manage-data-precedence" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/admin/people/profilePropertySettings/{profilePropertySettingId}</code> <a href="https://learn.microsoft.com/graph/api/profilepropertysetting-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Default privacy setting of a custom SharePoint profile property and whether users may override it</strong><br><small>Tenant</small><br><small class="controls__note">Set with the User can override box. Microsoft documents no remote API for creating custom properties.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>More features › User profiles › Open › People › Manage User Properties › New Property › Policy Settings <a href="https://learn.microsoft.com/sharepoint/add-and-edit-user-profile-properties" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether searches return all user profiles matching a custom property's value (Indexed)</strong><br><small>Tenant</small><br><small class="controls__note">Alias, in the same section, is available only when the Default Privacy Setting is Everyone.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>More features › User profiles › Open › People › Manage User Properties › New Property › Search Settings › Indexed <a href="https://learn.microsoft.com/sharepoint/add-and-edit-user-profile-properties" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users can edit the value of a custom SharePoint profile property</strong><br><small>Tenant</small><br><small class="controls__note">Properties editable by end users cannot be loaded through the bulk import API.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>More features › User profiles › Open › People › Manage User Properties › New Property › Allow users to edit values for this property <a href="https://learn.microsoft.com/sharepoint/add-and-edit-user-profile-properties" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Bulk import of custom SharePoint profile property values from an external source</strong><br><small>Tenant</small><br><small class="controls__note">CSOM method, callable from .NET or PowerShell. It needs property mapping information and the location of the data file; the target properties must already exist.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>API</strong><br><code>Office365Tenant.QueueImportProfileProperties</code> <a href="https://learn.microsoft.com/sharepoint/dev/solution-guidance/bulk-user-profile-update-api-for-sharepoint-online" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Removal of an individual certification from a user's Microsoft 365 profile</strong><br><small>User</small><br><small class="controls__note">Beta. Delegated User.ReadWrite is least privileged, User.ReadWrite.All higher; application permissions are not supported.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>DELETE /beta/users/{userId}/profile/certifications/{id}</code> <a href="https://learn.microsoft.com/graph/api/personcertification-delete?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can create new Microsoft Edge browser profiles with Add profile (the other sense of profile)</strong><br><small>User</small><br><small class="controls__note">Enabled or not configured allows Add profile. Windows and macOS from version 77.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Enable profile creation from the Identity flyout menu or the Settings page <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/browseraddprofileenabled" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value BrowserAddProfileEnabled (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/browseraddprofileenabled" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

**Roles.** Profile card settings in the Microsoft 365 admin center need Global Administrator or People Administrator. Delegated Graph calls on profileCardProperty need the signed-in user to hold a Tenant Administrator role, and the PowerShell commands that add, update or remove profile card properties need the PeopleSettings.ReadWrite.All permission. For updating profilePropertySetting, People Administrator is the least privileged role; the admin centre steps for data prioritization are marked as applying to Global Administrator. SharePoint user profile properties are managed by an account with SharePoint admin permissions.

**How they interact.** Precedence decides which source's value a profile shows, visibility decides whether a profile card shows it, and neither deletes data from its source. The SharePoint privacy, edit and search settings apply to SharePoint custom properties, not to Entra attributes on profile cards. Custom SharePoint properties have no remote API for creation, so that step is manual in each tenant. Users can export their profile card data to see the source ID behind each property, which tells the administrator which system to correct. The Edge row governs browser profiles only and has no effect on Microsoft 365 profile data.

## What to check

- Review which optional properties are switched on under People settings > Profile card > Contact info.
- List the tenant's profile card properties and confirm that no custom extension attribute shown on cards holds sensitive data.
- Open Manage User Properties in the SharePoint admin center and check each custom property's default privacy setting, User can override and Indexed options.
- Confirm which custom properties users may edit and which an HR import maintains, since one property cannot be both.
- Check the data prioritization order in the Organizational Data Service settings.
- Look for awards and certifications in users' Microsoft 365 profiles before features show them more widely.
- Decide whether BrowserAddProfileEnabled should be disabled on managed Edge installations.

## Open questions

- Which audit events record changes to profile card settings, SharePoint custom properties or data precedence?
- Does a custom property's SharePoint default privacy setting limit what Copilot Search returns about it?
- Is there a tenant setting that stops users adding awards, certifications or skills to their own Microsoft 365 profile?
- When will the Graph `profile` resource reach v1.0?

<!-- verifier-findings (2027-01-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters: Copilot Search example / behaviour: Copilot Search can surface people through custom SharePoint profile properties. | Found: Searched: Copilot Search custom SharePoint user profile properties people search; "Copilot Search" "custom profile properties". Read copilot-search-overview and copilot-search-faq excerpts and add-and-edit-user-profile-properties; none states this specific capability. | Fix: Remove the 'Copilot Search by custom profile properties' example from Why it matters. Keep the supported explanation of SharePoint Indexed search.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[3].ui / admin-path: The custom SharePoint profile property privacy path is More features > User profiles > Open > People > Manage User Properties > New Property > Policy Settings. | Found: In the Policy Settings section, select the policy setting and default privacy setting that you want for this property. Select the User can override box to enable users to override these settings. | Fix: Complete controls[3].ui.path and its rendered table entry as 'More features > User profiles > Open > People > Manage User Properties > New Property > Policy Settings > Default Privacy Setting'. Keep the note naming User can override. The current path stops in the correct section. | Source: https://learn.microsoft.com/sharepoint/add-and-edit-user-profile-properties
- [supported, minor] controls[7].note / role: Application permissions are not supported for certification deletion. | Found: Application | Not supported. | Not supported. | Fix: Replace 'application permissions are not supported' with 'the REST reference says application permissions are not supported, but the Remove-MgBetaUserProfileCertification reference lists User.ReadWrite.All, AgentIdUser.ReadWrite.All and AgentIdUser.ReadWrite.IdentityParentedBy for application access'. Cite https://learn.microsoft.com/powershell/module/microsoft.graph.beta.people/remove-mgbetauserprofilecertification?view=graph-powershell-beta alongside the existing REST reference. | Source: https://learn.microsoft.com/graph/api/personcertification-delete?view=graph-rest-beta
- [supported, minor] summary; controls[2].governs; What it is; Governance controls: How they interact / behaviour: Source precedence decides which source supplies the returned value when profile data overlaps. | Found: When multiple sources provide overlapping data, a tenant administrator can configure the authoritative source of profile data for users in their organization. | Fix: Narrow the summary and How they interact to 'For single-valued data, precedence decides which source supplies the returned value.' Replace the general explanation in What it is with 'For single-valued data, source precedence selects the value from the highest-priority source that has a value. For multi-valued data such as phones, emails, projects or skills, it orders data from multiple sources; clients decide how to consume it.' Replace controls[2].governs and its rendered label with 'Source precedence for Microsoft 365 profile data'. The qualification is at https://learn.microsoft.com/graph/profilepriority-configure-profilepropertysetting. | Source: https://learn.microsoft.com/microsoft-365-apps/org-data-service/manage/manage-data-precedence
- [supported, minor] sources; Why it matters; Governance controls: Roles; What it is / behaviour: The People Skills example, SharePoint administrator role and source-precedence qualification are supported by Microsoft pages absent from the source list. | Found: The Skills profile visibility setting controls whether any skills (AI-inferred, confirmed, or imported) are shown and visible to other users via the Microsoft 365 Live Profile Card | Fix: Add these supporting pages to sources: https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls; https://learn.microsoft.com/sharepoint/manage-user-profiles; https://learn.microsoft.com/graph/profilepriority-configure-profilepropertysetting. They support the existing People Skills example, SharePoint administrator role and source-precedence qualification respectively. | Source: https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls
-->
