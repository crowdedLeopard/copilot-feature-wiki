---
title: "Microsoft Teams: School Connection access for parents who sign in with a phone number"
slug: "microsoft-teams-school-connection-providing-access-to-parents-via-their-phone-number"
roadmapId: 398447
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Parents and guardians can reach their child's School Connection profile in Teams mobile by signing in with a phone number the school has registered as their contact. Schools that use School Connection should check the contact data it matches on."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","iOS"]
targetDate: "July CY2024"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "unknown"
  notes: "Microsoft has not published which licence, if any, covers School Connection for the school or for parents. School Data Sync, which loads parent contacts, needs an SDS Plan 1 (A1) or SDS Plan 2 (A3 / A5) licence for the Global Administrator who uses it."
audiences: ["m365-admin","service-owner","compliance","end-user"]
tags: ["teams","education","mobile","android","ios","personal-microsoft-account","privacy","school-data-sync"]
sources:
  - title: "Microsoft Teams: School Connection – Providing access to parents via their phone number"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=398447"
    kind: "roadmap"
  - title: "Release notes for Microsoft Teams admin features"
    url: "https://learn.microsoft.com/officeupdates/teams-admin"
    kind: "learn"
  - title: "Sync Parents and Guardian Contacts in SDS"
    url: "https://learn.microsoft.com/schooldatasync/parents-and-guardians-in-sds"
    kind: "learn"
  - title: "Manage data with Microsoft 365"
    url: "https://learn.microsoft.com/schooldatasync/manage-data-microsoft-365"
    kind: "learn"
  - title: "relatedContact resource type"
    url: "https://learn.microsoft.com/graph/api/resources/relatedcontact?view=graph-rest-beta"
    kind: "learn"
  - title: "Manage the Approvals app in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/approval-admin"
    kind: "learn"
  - title: "Parent and guardian contacts, including phone numbers, written to each student's record (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/relatedcontact-update?view=graph-rest-beta"
    kind: "learn"
  - title: "Whether educators can update parents' contact information (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseducationconfiguration"
    kind: "learn"
videos: []
related: []
controls:
  - governs: "Parent and guardian contacts, including phone numbers, written to each student's record"
    scope: "user"
    ui:
      surface: "School Data Sync"
      path: "Sync > Configuration > Managed data > Edit provisioning settings > Manage user details > User options > Student contacts associations"
      docs: "https://learn.microsoft.com/schooldatasync/manage-data-microsoft-365"
    api:
      kind: "graph"
      call: "PATCH /beta/education/users/{id}"
      docs: "https://learn.microsoft.com/graph/api/relatedcontact-update?view=graph-rest-beta"
    note: "The request body sets relatedContacts and replaces the whole collection. Graph needs the EduRoster.ReadWrite.All application permission. This is a Microsoft Graph beta API, subject to change and not supported for production applications."
  - governs: "Whether educators can update parents' contact information"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsEducationConfiguration -UpdateParentInformation Disabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseducationconfiguration"
    note: "Teams Service Administrator. Default value Enabled. The reference does not mention School Connection."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-11-19T01:58:21"
changes:
  - date: "2026-12-04"
    note: "New briefing: phone-number access to School Connection, the parent contact data it relies on, and the SDS, Graph and Teams PowerShell settings that govern that data."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 56 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-04"
    note: "Corrected the release-notes date for School Connection to 14 December 2023, narrowed claims that the SDS, Graph and educator-update controls decide School Connection access, and noted that the Graph relatedContacts update is a beta API."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 62 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 61 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 68 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 69 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 72 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 72
  confirmed: 70
  unconfirmed: 0
  contradicted: 2
  attempts: 0
  hash: "65c693568b9447e009d9e3397ff2092f"
---

## What's changing

A parent or guardian who signs in to Teams on a phone with their phone number can now open their child's profile in School Connection, provided the school has registered that number as a parent or guardian contact. The roadmap item adds that a parent also gets access if the phone number or email address the school registered is saved as sign-in information on their Microsoft account.

School Connection is the app in Teams mobile that shows parents their child's schoolwork. Microsoft's Teams admin release notes (14 December 2023) say parents can see upcoming, overdue and recently completed assignments, assignment feedback, grades, rubric feedback and insights from the past month on digital activity, assignment turn-ins and reading progress. The same notes say School Connection has to be enabled by school IT administrators through a setting in the Teams admin center before parents can view their child's profile. Microsoft Learn does not describe the phone-number sign-in itself, so what follows about its behaviour is the roadmap's description.

The roadmap item is **Launched**, General Availability, with a target of July CY2024, on Android and iOS, in Worldwide (Standard Multi-Tenant). The 14 December 2023 release notes said School Connection was generally available in all regions except countries in the European Union and the European Free Trade Association, with release there to come later.

## Why it matters

This change makes the school's parent contact list the key to student data. Whoever controls a phone number or email address that the school registered against a student can, on the roadmap's description, open that student's assignments and grades. A number that has been reassigned, mistyped or left in place after a custody change becomes access for the wrong person.

Nobody can view a child's profile until School Connection is enabled in the Teams admin center, so schools that have not turned it on see no change. For schools that have, Microsoft has not said whether phone-number access needs any further step, so expect it to apply to every contact already loaded. Plan a check of that contact data before relying on it.

## Risk assessment

**Data exposure**
- Access rests on matching the sign-in phone number or email to the contact the school registered. Student assignments, grades and feedback reach whoever holds that number. Check the contact details registered by the school.
- SDS keeps a parent removed from the import as an inactive record rather than deleting it; only active parents and guardians are shown as available. Removing one contact means removing all of a student's contacts and re-adding the rest.

**Security & identity**
- Parents sign in with their phone number or Microsoft account, on the roadmap's description. Microsoft has not documented how the match to a registered contact is verified, or which of the school's identity controls apply to these sign-ins; confirm both before relying on them.
- Contact details can be changed by educators where the **UpdateParentInformation** setting is Enabled, its default. Teacher requests made in the Parent app need admin approval in the Approvals app before they take effect there.

**Autonomy & actions**
- No change: School Connection shows information to parents and is not described as acting on anything.

**Change & support**
- Expect parents to contact the school when the number they sign in with differs from the one on record. The SDS guidance asks for phone numbers in E.164 format (+ country code, area code, number, no spaces), and mismatches in format are a likely cause of failed access.

## Cost and licensing

- **Licence:** Not yet published. Neither the Teams admin release notes nor the School Data Sync pages name a licence for School Connection, for the school or for parents.
- **Meter:** none is documented for this feature at the time of writing (December 2026).
- **Related licence:** the [Manage data with Microsoft 365](https://learn.microsoft.com/schooldatasync/manage-data-microsoft-365) page says the Global Administrator accessing SDS needs an SDS Plan 1 (A1) or SDS Plan 2 (A3 / A5) licence.
- **Indirect costs:** admin time to clean and reformat parent phone numbers, and support time for parents who cannot get in.

## Scope

- **Who:** parents and guardians using Teams mobile, linked to students whose school has registered their contact details.
- **Contact roles:** SDS supports only the parent and guardian roles for this data; contacts imported as Relative, Aide, Doctor or Other aren't available.
- **Prerequisites:** School Connection must be enabled by school IT administrators in the Teams admin center.
- **Roles:** Teams Service Administrator for **Set-CsTeamsEducationConfiguration**; Global Administrator to set up SDS; an app with the EduRoster.ReadWrite.All application permission for the Graph update.
- **Platforms:** Android and iOS.
- **Clouds:** Worldwide (Standard Multi-Tenant) on the roadmap item.
- **Status:** Launched, target July CY2024.

## Governance guidance

### Before rollout
- Decide whether the school wants parent access to School Connection at all, and confirm with the Teams administrator whether it is enabled in the Teams admin center.
- Audit parent and guardian phone numbers in the school information system and SDS import for duplicates, reassigned numbers and contacts who should no longer have access.
- Reformat phone numbers to E.164 (for example +12223334444) before the next SDS sync.
- Confirm that SDS imports only the parent and guardian roles for people who should see student records.

### At rollout
- Turn on **Student contacts associations** in the SDS managed data configuration only once the contact data has been checked.
- Set **UpdateParentInformation** with **Set-CsTeamsEducationConfiguration** to match who may change parent contacts: Enabled lets educators update them, Disabled turns that off.
- Tell parents which phone number or email address the school holds for them, so they sign in with the same one.

### After rollout
- Handle custody and contact changes by updating the SIS record or replacing the student's full relatedContacts collection with **PATCH /beta/education/users/{id}**, since single contacts cannot be removed alone. This is a Microsoft Graph beta API, subject to change and not supported for production applications.
- Review approval requests for parent contact changes in the Approvals app promptly; approved changes reach the Parent app after about 60 minutes.
- Track parent sign-in problems raised with the school as a signal of mismatched contact data.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Parent and guardian contacts, including phone numbers, written to each student's record</strong><br><small>User</small><br><small class="controls__note">The request body sets relatedContacts and replaces the whole collection. Graph needs the EduRoster.ReadWrite.All application permission. This is a Microsoft Graph beta API, subject to change and not supported for production applications.</small></td><td data-label="Admin UI"><strong>School Data Sync</strong><br>Sync › Configuration › Managed data › Edit provisioning settings › Manage user details › User options › Student contacts associations <a href="https://learn.microsoft.com/schooldatasync/manage-data-microsoft-365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /beta/education/users/{id}</code> <a href="https://learn.microsoft.com/graph/api/relatedcontact-update?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether educators can update parents' contact information</strong><br><small>Tenant</small><br><small class="controls__note">Teams Service Administrator. Default value Enabled. The reference does not mention School Connection.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsEducationConfiguration -UpdateParentInformation Disabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamseducationconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

School Connection itself is switched on through a setting in the Teams admin center, according to Microsoft's [Teams admin release notes](https://learn.microsoft.com/officeupdates/teams-admin). Microsoft Learn does not give the path to that setting at the time of writing (December 2026), and the **Set-CsTeamsEducationConfiguration** reference lists no parameter for it. No separate control for phone-number sign-in is documented.

These rows document parent-contact provisioning and educator-update controls; their effect on the contact matching used by School Connection is not yet documented. The SDS toggle writes imported contacts to student records; the Graph update replaces a student's whole contact list in one request and needs an app with the EduRoster.ReadWrite.All application permission granted by an administrator. The relatedContact resource also carries an **accessConsent** property, described as whether the user has been consented to access student data; Microsoft does not say whether School Connection reads it.

Teachers can also request parent contact changes from the Parent app; an admin approves or rejects them in the [Approvals app](https://learn.microsoft.com/microsoftteams/approval-admin).

## Open questions

- Does phone-number access need any step beyond enabling School Connection, or does it apply at once to every contact already loaded? Watch the Teams admin release notes.
- Where in the Teams admin center is the School Connection setting, and can it be scripted?
- Does School Connection honour the **accessConsent** property on a relatedContact, so a school can load a contact without granting access?
- Do contact changes made by teachers through the Parent app, or under **UpdateParentInformation**, change the contact that School Connection matches on?
- Is School Connection now available to schools in the EU and EFTA, and under which data boundary terms?

<!-- rationale
risk: Medium. Anyone who signs in to Teams mobile with a phone number the school registered as a parent contact gets the child's assignments and grades, so wrong or out-of-date numbers in the school's contact data expose student records.
cost: Low. The only cost the sources show is admin time to check parent contact data; a licence for School Connection is not yet published.
impact: Medium. Parents and guardians of students at schools that use School Connection notice it, along with the school IT staff who keep their contact details.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model and notes; Cost and licensing: Licence; rationale: cost / licensing: School Connection-specific licensing is not published, so the briefing labels its licensing model unknown. | Found: Assign licenses to user accounts for access to Microsoft 365 services, including Teams. ... Microsoft Teams is part of the free Microsoft 365 A1 for Students SKU. | Fix: Set licensing.model to included. Replace the first licensing.notes sentence and the Licence bullet with: 'The school follows existing Teams licensing: Microsoft Teams is part of the free Microsoft 365 A1 for Students SKU. Microsoft has not published a School Connection-specific entitlement or a parent licensing requirement.' Cite https://learn.microsoft.com/microsoftteams/teams-edu-licensing. Keep the SDS licensing statement and the cost rationale's narrower feature-specific gap. | Source: https://learn.microsoft.com/microsoftteams/teams-edu-licensing
- [contradicted, minor] Governance guidance: Before rollout; Governance controls / consistency: The checklist's instruction to check School Connection enablement has no corresponding controls-table row. | Found: Checklist: 'confirm with the Teams administrator whether it is enabled in the Teams admin center.' Table rows: parent and guardian contacts written to student records; whether educators can update parents' contact information. | Fix: Remove 'and confirm with the Teams administrator whether it is enabled in the Teams admin center' from the first Before rollout bullet. Preserve the explanatory enablement prose; do not add a control row.
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: The checklist's instruction to review approval requests has no corresponding controls-table row. | Found: Checklist: 'Review approval requests for parent contact changes in the Approvals app promptly'. Table rows: parent and guardian contacts written to student records; whether educators can update parents' contact information. | Fix: Remove the After rollout bullet beginning 'Review approval requests for parent contact changes in the Approvals app promptly'. Preserve the explanatory Approvals prose; do not add a control row.
-->
