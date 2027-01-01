---
title: "Microsoft Places: AI-assisted Initialize-Places script for onboarding rooms to the Places Directory"
slug: "m365-app-microsoft-places-onboard-to-the-places-directory-with-ai"
roadmapId: 488102
topic: "modern-work"
products: ["Microsoft 365 app"]
summary: "Microsoft plans an AI-powered version of the Initialize-Places PowerShell cmdlet that builds the Places building and floor hierarchy from existing Exchange rooms. Admin-run only; check who holds the Places roles before using it."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Developer"]
targetDate: "December CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's Places licence page lists Places management (portal, PowerShell, Microsoft Graph) as a Core feature for plans such as Microsoft 365 E3/E5 and Business Basic/Standard/Premium. It says AI-driven features such as Copilot room booking need a Microsoft Copilot licence; licensing for the AI-powered Initialize-Places is not yet published."
audiences: ["m365-admin","service-owner"]
tags: ["microsoft-places","powershell","exchange","onboarding","ai"]
sources:
  - title: "Microsoft 365 Roadmap 488102"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=488102"
    kind: "roadmap"
  - title: "Initialize-Places"
    url: "https://learn.microsoft.com/microsoft-365/places/powershell/initialize-places"
    kind: "learn"
  - title: "Configuring Places"
    url: "https://learn.microsoft.com/microsoft-365/places/configuring-places/buildings-floors-sections"
    kind: "learn"
  - title: "Configure buildings and floors"
    url: "https://learn.microsoft.com/microsoft-365/places/get-started/quick-setup-buildings-floors"
    kind: "learn"
  - title: "Frequently Asked Questions"
    url: "https://learn.microsoft.com/microsoft-365/places/frequently-asked-questions"
    kind: "learn"
  - title: "License requirements"
    url: "https://learn.microsoft.com/microsoft-365/places/what-is-places/license-requirements"
    kind: "learn"
  - title: "Enable others as Places administrators"
    url: "https://learn.microsoft.com/microsoft-365/places/day-to-day-admin/enable-others-as-places-admins"
    kind: "learn"
  - title: "Set up your account as a Places Admin"
    url: "https://learn.microsoft.com/microsoft-365/places/what-is-places/set-up-your-account-places-admin"
    kind: "learn"
  - title: "Get-PlacesSettings"
    url: "https://learn.microsoft.com/microsoft-365/places/powershell/get-placessettings"
    kind: "learn"
  - title: "Who can upload Places directory data in bulk (Places Administrator role) (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/rbacapplication-post-roleassignments?view=graph-rest-1.0"
    kind: "learn"
  - title: "Whether users see buildings in Work plans, Workplace presence and Places finder (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/places/powershell/set-placessettings"
    kind: "learn"
videos: []
related: ["m365-new-profile-cards-for-buildings-rooms-and-desks","m365-app-microsoft-places-support-to-gcc-high"]
controls:
  - governs: "Who can upload Places directory data in bulk (Places Administrator role)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Roles > Role assignments > Exchange > Places Administrator > Assigned"
      docs: "https://learn.microsoft.com/microsoft-365/places/day-to-day-admin/enable-others-as-places-admins"
    api:
      kind: "graph"
      call: "POST /v1.0/roleManagement/directory/roleAssignments"
      docs: "https://learn.microsoft.com/graph/api/rbacapplication-post-roleassignments?view=graph-rest-1.0"
    note: "Places Administrator is a Microsoft Entra role. Privileged Role Administrator is the least privileged role that can call the Graph operation."
  - governs: "Whether users see buildings in Work plans, Workplace presence and Places finder"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-PlacesSettings -EnableBuildings 'Default:false'"
      docs: "https://learn.microsoft.com/microsoft-365/places/powershell/set-placessettings"
    note: "Needs the Exchange MailRecipients and Places TenantPlacesManagement roles. Changes can take up to 12 hours to propagate."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2025-08-28T23:00:27"
changes:
  - date: "2026-12-03"
    note: "New briefing on the planned AI-powered Initialize-Places onboarding script, with the Places Administrator role and building visibility controls."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 76 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-03"
    note: "Corrected the Option 3 description (the exported script configures the directory when run) and narrowed statements about when the Places Directory changes; removed an unsupported room-list checklist step."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 80 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 76 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 89 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 88 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 88
  confirmed: 88
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "3bdee7adfa738211db25e835fe70c4f4"
---

## What's changing

Microsoft plans a "new and improved AI-powered" version of the `Initialize-Places` PowerShell script for onboarding an organisation's rooms and workspaces to the Places Directory, the hierarchy of buildings, floors, sections, rooms and desks that Microsoft Places depends on.

The `Initialize-Places` cmdlet is already documented on Microsoft Learn. It parses existing rooms and workspaces in the tenant and infers building, floor and section names, and the administrator reviews and edits them before anything is created. It runs in three options: Option 1 exports a suggested mapping file, *ResourceAccountsMapped.csv*, with a Confidence column for the inferred names; Option 2 imports the reviewed CSV and creates the hierarchy; Option 3 exports *PlacesOnboardingScript.ps1* without changing the directory; the administrator must run that script manually to configure the directory. Option 1 includes only rooms and workspaces in Exchange Online that are associated with a room list and not yet parented to a floor or section. Microsoft Learn does not describe an AI component in the cmdlet at the time of writing (December 2026), so what the AI changes is known only from the roadmap description.

The roadmap item is **In development**, with a target of **December CY2025**, for General Availability in the Worldwide (Standard Multi-Tenant) cloud on the Developer platform. The target has passed while the status is unchanged.

## Why it matters

The hierarchy this cmdlet builds is the foundation for most of Places: Microsoft's configuration page says it enables workplace presence, building-based location, desk booking, room discovery, space analytics and wayfinding. Better inference means less hand-editing of the CSV, but a wrong building or floor name, once imported, is what users see. The Initialize-Places page says spelling differences across CSV files create additional buildings, floors or sections.

In the documented Initialize-Places workflow, Option 2 imports the reviewed CSV; alternatively, an administrator can execute the script exported by Option 3. Two Microsoft pages differ on what users then see: the Initialize-Places page says uploading a CSV makes building names visible in Work plans and workplace presence, while the buildings configuration page says buildings are not visible by default and are turned on with `Set-PlacesSettings -EnableBuildings`. Treat building visibility as a setting to check, not an assumption.

## Risk assessment

**Data exposure**
- Option 1 writes room and workspace SMTP addresses, room lists, street address, city and country or region to a local CSV file on the administrator's machine. Handle and delete that file as directory data.
- Microsoft has not documented what data the AI-powered inference reads or where it is processed; see Open questions.

**Security & identity**
- The Initialize-Places page names no role. Microsoft's Places roles page lists "Upload Places directory data in bulk" under the Places Administrator role, and says Global Administrator and Exchange Administrator can manage all aspects of Places. Assigning Places Administrator (first row of the table) avoids using those broader roles for onboarding.

**Autonomy & actions**
- No autonomous action: the cmdlet suggests names and the administrator imports them. Option 3 lets one person generate the script and another review and run it.

**Change & support**
- Inferred names can be wrong. The page says rooms in two or more room lists get a blank building name, and rooms in no room list are left out. Expect support questions if users see duplicate or misnamed buildings after import.

## Cost and licensing

Microsoft's [Places licence requirements page](https://learn.microsoft.com/microsoft-365/places/what-is-places/license-requirements) lists Places management through the Places management portal, PowerShell and Microsoft Graph as a Core feature, available to users with plans including Microsoft 365 Business Basic, Standard and Premium, Microsoft 365 or Office 365 E1, E3 and E5, A1, A3 and A5, F1 and F3, and Microsoft Teams Enterprise, Essentials and standalone.

The same page says AI-driven features such as Copilot room booking require a Microsoft Copilot licence. Whether the AI-powered Initialize-Places falls under that rule is not yet published. No meter is documented for the cmdlet. The indirect cost is administrator time to review the inferred CSV.

## Scope

- **Who uses it:** Places administrators, from PowerShell 7 (version 7.4.0 or later) with the latest MicrosoftPlaces module, installed with `Install-Module -Name MicrosoftPlaces -Force`.
- **Roles:** Places Administrator (assigned in the Microsoft 365 admin center, the Microsoft Entra admin center or Microsoft Graph); Global Administrator and Exchange Administrator can also manage Places.
- **Input:** rooms and workspaces in Exchange Online associated with a room list. In Exchange hybrid environments, the Places licence page says Places features are only available for users with a mailbox managed in Exchange Online.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platform:** Developer, as the roadmap record lists.

## Governance guidance

### Before rollout
- Assign the Places Administrator role to the people who will run the import, rather than Global Administrator or Exchange Administrator, which Microsoft recommends using only in exceptional cases.
- Check the current `-EnableBuildings` value with `Get-PlacesSettings -ReadFromPrimary`, and decide whether users should see buildings straight after import.
- Ask Microsoft what data the AI-powered inference sends and where it is processed before running it on production room data.

### At rollout
- Update the module with `Install-Module -Name MicrosoftPlaces -Force` before running `Initialize-Places`, so the documented options appear.
- Review each InferredBuildingName, InferredFloorName and InferredSectionName against the Confidence column, keeping spellings identical across files.
- Use Option 3 to export *PlacesOnboardingScript.ps1* where security wants to see the commands before they run.
- Delete the exported CSV files once the import is complete.

### After rollout
- Read *fileToImport-ImportResults.csv* for issues encountered during the upload.
- Verify in the Teams account manager or the new Outlook calendar that a user can set workplace presence to a building.
- Allow up to 24 hours for room and workspace associations to appear before re-importing.
- Re-run Option 1 when new rooms are added; it lists only rooms not yet parented to a floor or section.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Who can upload Places directory data in bulk (Places Administrator role)</strong><br><small>Tenant</small><br><small class="controls__note">Places Administrator is a Microsoft Entra role. Privileged Role Administrator is the least privileged role that can call the Graph operation.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Roles › Role assignments › Exchange › Places Administrator › Assigned <a href="https://learn.microsoft.com/microsoft-365/places/day-to-day-admin/enable-others-as-places-admins" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/roleManagement/directory/roleAssignments</code> <a href="https://learn.microsoft.com/graph/api/rbacapplication-post-roleassignments?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users see buildings in Work plans, Workplace presence and Places finder</strong><br><small>Tenant</small><br><small class="controls__note">Needs the Exchange MailRecipients and Places TenantPlacesManagement roles. Changes can take up to 12 hours to propagate.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PlacesSettings -EnableBuildings 'Default:false'</code> <a href="https://learn.microsoft.com/microsoft-365/places/powershell/set-placessettings" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The cmdlet itself has no documented switch: it runs only when an administrator with Places permissions runs it, so the role assignment is the control over who can change the Places Directory. `Set-PlacesSettings` needs both the Exchange MailRecipients role and the Places TenantPlacesManagement role, and its changes can take up to 12 hours to take effect across the tenant. Option 3 is a separation-of-duties aid, not an enforced approval step.

## Open questions

- What does the AI-powered version of Initialize-Places change compared with today's inference from room properties and room lists? Watch the [Initialize-Places page](https://learn.microsoft.com/microsoft-365/places/powershell/initialize-places).
- Which data does the AI step read, and is it processed inside the Microsoft 365 service boundary?
- Does the AI-powered version need a Microsoft Copilot licence, as the Places licence page says of AI-driven features such as Copilot room booking?
- Does importing a CSV make buildings visible to users when `-EnableBuildings` is off, given that two Places pages describe this differently?
- With the December CY2025 target passed, when will the roadmap item move from In development? Watch the roadmap item and Message center.

<!-- rationale
risk: Low. It is a cmdlet an administrator runs, and the documented Initialize-Places workflow lets that administrator review inferred names before using Option 2 or manually executing the script exported by Option 3; what the AI step processes is not yet documented.
cost: Low. Places management through PowerShell is a Core Places feature in the listed Microsoft 365 plans; the cost shown is admin time. Whether the AI-powered version needs a Microsoft Copilot licence is not yet published.
impact: Low. Places administrators use the cmdlet; users notice only the buildings and floors it creates, in Work plans and workplace presence.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].note; Governance controls table / role: Places Administrator is a Microsoft Entra role. | Found: The Places Administrator role is assigned and managed through Microsoft Entra ID. | Fix: Append to controls[0].note and the rendered note: 'Microsoft's account-setup guide instead calls Places Administrator an Exchange role.' Cite the already listed https://learn.microsoft.com/microsoft-365/places/what-is-places/set-up-your-account-places-admin, which says 'You need a Places Administrator Exchange Role assigned from the M365 Admin Center.' | Source: https://learn.microsoft.com/microsoft-365/places/day-to-day-admin/enable-others-as-places-admins
- [supported, minor] controls[0].ui; Governance controls table / admin-path: Microsoft 365 admin center > Roles > Role assignments > Exchange > Places Administrator > Assigned reaches role membership. | Found: Go to Roles > Role assignments. Under the Exchange tab, select Places Administrator, then go to the Assigned tab. Add users to the role. | Fix: Extend controls[0].ui.path and the rendered path to 'Roles > Role assignments > Exchange > Places Administrator > Assigned > Add users', as given at https://learn.microsoft.com/microsoft-365/places/day-to-day-admin/enable-others-as-places-admins. | Source: https://learn.microsoft.com/microsoft-365/places/day-to-day-admin/enable-others-as-places-admins
- [supported, minor] controls[0].api; Governance controls table / command: POST /v1.0/roleManagement/directory/roleAssignments creates a Microsoft Graph directory role assignment. | Found: POST https://graph.microsoft.com/v1.0/roleManagement/directory/roleAssignments ... "roleDefinitionId": "c2cf284d-6c41-4e6b-afac-4b80928c9034", "principalId": "f8ca5a85-489a-49a0-b555-0a6d81e56f0d", "directoryScopeId": "/" | Fix: Keep the call unchanged. Append to controls[0].note and the rendered note: 'The request body sets roleDefinitionId to the Places Administrator role, principalId to the assignee, and directoryScopeId to / for tenant-wide scope.' Reference: https://learn.microsoft.com/graph/api/rbacapplication-post-roleassignments?view=graph-rest-1.0. | Source: https://learn.microsoft.com/graph/api/rbacapplication-post-roleassignments?view=graph-rest-1.0
- [supported, minor] controls[0].note; Governance controls table / role: Privileged Role Administrator is the least privileged supported role for calling the Graph role-assignment operation. | Found: For delegated access using work or school accounts, the signed-in user must be assigned a supported Microsoft Entra role or a custom role ... Privileged Role Administrator is the least privileged role supported for this operation. | Fix: Replace the role sentence in controls[0].note and the rendered note with: 'For delegated Graph access using a work or school account, Privileged Role Administrator is the least privileged supported Microsoft Entra role.' Reference: https://learn.microsoft.com/graph/api/rbacapplication-post-roleassignments?view=graph-rest-1.0. | Source: https://learn.microsoft.com/graph/api/rbacapplication-post-roleassignments?view=graph-rest-1.0
- [supported, minor] controls[1].note; Governance controls table; Governance controls prose / role: The Set-PlacesSettings reference requires the Exchange MailRecipients role. | Found: You must have both the Exchange MailRecipients role and the Places TenantPlacesManagement role. | Fix: Retain the reference's requirement, but append to controls[1].note, the rendered note and the prose role qualification: 'Microsoft's account-setup guide instead calls the Exchange role MailRecipient (singular).' Cite https://learn.microsoft.com/microsoft-365/places/what-is-places/set-up-your-account-places-admin. | Source: https://learn.microsoft.com/microsoft-365/places/powershell/set-placessettings
-->
