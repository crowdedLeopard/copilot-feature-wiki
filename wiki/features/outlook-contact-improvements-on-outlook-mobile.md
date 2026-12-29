---
title: "Outlook mobile: contacts enriched with directory profile information and identical duplicates hidden"
slug: "outlook-contact-improvements-on-outlook-mobile"
roadmapId: 493753
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook for iOS and Android enriches contacts with directory details and hides identical duplicates. It is on by default with no admin control. Notify users and ensure they update Outlook after rollout."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","iOS"]
targetDate: "July CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Comes with the Outlook for iOS and Android app. Microsoft's FAQ says commercial users need an Office 365 or Microsoft 365 subscription that includes the Office desktop apps, or a listed plan such as E1, F1 or Business Basic for screens of 10.1 inches or less."
audiences: ["m365-admin","change-adoption"]
tags: ["outlook","mobile","ios","android","user-profiles","entra-id"]
sources:
  - title: "Microsoft 365 Roadmap 493753"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=493753"
    kind: "roadmap"
  - title: "MC1093912: (Updated) Microsoft Outlook for iOS/Android: Improved Contacts with profile enrichment and duplicate management"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1093912"
    kind: "message-center"
  - title: "Outlook for iOS and Android in Exchange Online: FAQ"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-faq"
    kind: "learn"
  - title: "Deploying Outlook for iOS and Android app configuration settings in Exchange Online"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android-configuration-with-microsoft-intune"
    kind: "learn"
  - title: "Add or update a user's profile information and settings in the Microsoft Entra admin center"
    url: "https://learn.microsoft.com/entra/fundamentals/how-to-manage-user-profile-info"
    kind: "learn"
  - title: "Update user"
    url: "https://learn.microsoft.com/graph/api/user-update?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["user-profiles","outlook-external-tag-in-contact-suggestions"]
controls:
  - governs: "Whether profile enrichment and duplicate hiding apply in Outlook mobile"
    scope: "tenant"
    ui: null
    api: null
    note: "MC1093912 states that no admin controls exist; the enhancements are on by default on iOS and Android."
  - governs: "Job title and department held for each user in the directory"
    scope: "user"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > Users > user > Edit properties > Job information"
      docs: "https://learn.microsoft.com/entra/fundamentals/how-to-manage-user-profile-info"
    api:
      kind: "graph"
      call: "PATCH /v1.0/users/{id | userPrincipalName}"
      docs: "https://learn.microsoft.com/graph/api/user-update?view=graph-rest-1.0"
    note: "At least User Administrator for the admin UI. Request body properties jobTitle and department set these values. Edits the source data only; it does not switch the feature."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2025-07-29T23:15:56"
changes:
  - date: "2026-12-07"
    note: "New briefing: contact enrichment and duplicate hiding in Outlook mobile, on by default with no admin control, rolling out to end of March 2027 per MC1093912."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 45 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-07"
    note: "Corrected the summary to include the request to update Outlook after rollout, narrowed the directory data row to job title and department, and removed an unsupported claim about older app versions."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 48 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 47 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 46 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 46
  confirmed: 43
  unconfirmed: 1
  contradicted: 2
  attempts: 0
  hash: "c8b0ff4ff2cc11adcace2bb557a3c6a3"
---

## What's changing

Outlook for iOS and Android is changing its Contacts view: each contact appears in a single enriched view with additional profile information from the organisation's directory, where it is available, and identical duplicate contacts are hidden automatically.

Microsoft's notice MC1093912 says these enhancements are on by default on both iOS and Android, and that no admin controls exist. Users reach the list by selecting **Contacts** from the **Apps** section of the Outlook mobile app. The post says the same feature was released earlier to the People Hub in new Outlook for Windows (MC927963). Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the description in the roadmap item and MC1093912. Neither says which directory fields are added, or how the app decides that two contacts are identical.

The roadmap item is **Rolling out** for General Availability in the Worldwide (Standard Multi-Tenant) cloud, with a target of July CY2025. MC1093912, updated on 23 November 2026, gives a later window: rollout began mid-July 2025 and is expected to complete by end of March 2027 (previously mid-November 2026). The post sets no act-by date.

## Why it matters

The change arrives without anyone choosing it, so the first sign for most tenants will be users asking why their contact list looks different or why a contact they expected has gone. MC1093912 describes identical duplicates as hidden; it does not say they are deleted from the mailbox. Helpdesk staff should know that before treating a missing entry as data loss.

The enriched view puts directory data in front of mobile users more often. Microsoft's Entra documentation says identity information shown across Microsoft tools, Outlook included, is sourced from the user profile, so wrong job titles, departments or managers in Microsoft Entra ID will be more visible after this rollout. The work worth doing is a short user notice and, where directory data is known to be poor, a clean-up of the profile fields.

## Risk assessment

**Data exposure**
- The view adds profile information from the organisation's directory to contacts. The Outlook for iOS and Android FAQ already describes organisation information as accessible via the Global Address List in Exchange Online, so the wiki reads this as a new place for existing directory data rather than new data. Microsoft has not listed which fields appear.

**Security & identity**
- No change to sign-in, permissions or app protection is described in the roadmap item or MC1093912.

**Autonomy & actions**
- The app hides contacts it treats as identical duplicates without asking the user. MC1093912 says no admin controls exist, so the tenant cannot turn the hiding off.

**Change & support**
- Users who relied on seeing two entries for one person (for example a personal contact and a directory entry) may report missing contacts. The post covers the Contacts view in Outlook mobile; it does not mention the native iOS or Android Contacts app, where Microsoft's FAQ describes separate duplicate problems caused by the **Save Contacts** export.
- MC1093912 asks that users update to the latest version of Outlook for iOS or Outlook for Android after rollout.

## Cost and licensing

**Licence.** The change is part of the Outlook for iOS and Android app. The Outlook for iOS and Android FAQ says commercial users require an Office 365 or Microsoft 365 subscription that includes the Office desktop applications (Microsoft 365 Apps for Business, Microsoft 365 Business Standard, Microsoft 365 Apps for enterprise, Office 365 Enterprise E3, Office 365 Enterprise E5, or the Government or Education versions). Users with Office 365 Enterprise E1, Office 365 F1, Office 365 A1, Microsoft 365 Business Basic or an Exchange Online licence alone may use the app on devices with integrated screens of 10.1 inches diagonally or less. Nothing specific to this feature is published.

**Meter.** Microsoft publishes no meter or separate charge for this change.

**Indirect costs.** Admin and helpdesk time for a user notice and updated internal guides, which MC1093912 suggests, and any directory clean-up the organisation chooses to do.

## Scope

- **Users:** users of Outlook for iOS and Outlook for Android; MC1093912 says the enhancements apply to both versions.
- **Platforms:** Android and iOS, as the roadmap item lists. MC1093912 says the feature was released earlier to the People Hub in new Outlook for Windows.
- **Clouds:** Worldwide (Standard Multi-Tenant) on the roadmap item. The record lists no US Government cloud.
- **Rollout:** automatic, from mid-July 2025 to an expected end of March 2027, per MC1093912.
- **Prerequisites:** the latest version of the app, per MC1093912. The directory details shown depend on what is recorded in the directory for each person.
- **Roles:** no admin role configures the feature. Editing user profile data in the Microsoft Entra admin center needs at least the User Administrator role.

## Governance guidance

### Before rollout
- Send users a short notice that Outlook mobile now merges contacts into one view and hides identical duplicates, using the Contacts entry under Apps, as MC1093912 suggests.
- Brief the helpdesk that hidden duplicates are described as hidden, not deleted, before they handle reports of missing contacts.
- Check that job title, department and manager are filled in and correct in Microsoft Entra ID for staff, and correct synchronised users in Windows Server Active Directory instead.

### At rollout
- Ask mobile users to update Outlook for iOS or Outlook for Android to the latest version, as MC1093912 requests.
- Update internal guides and screenshots that show the old Outlook mobile contact list.

### After rollout
- Track helpdesk tickets about missing or merged contacts in Outlook mobile, and report reproducible cases to Microsoft support.
- Watch MC1093912 in Message center for further changes to the completion date, now end of March 2027.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether profile enrichment and duplicate hiding apply in Outlook mobile</strong><br><small>Tenant</small><br><small class="controls__note">MC1093912 states that no admin controls exist; the enhancements are on by default on iOS and Android.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Job title and department held for each user in the directory</strong><br><small>User</small><br><small class="controls__note">At least User Administrator for the admin UI. Request body properties jobTitle and department set these values. Edits the source data only; it does not switch the feature.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › Users › user › Edit properties › Job information <a href="https://learn.microsoft.com/entra/fundamentals/how-to-manage-user-profile-info" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/users/{id | userPrincipalName}</code> <a href="https://learn.microsoft.com/graph/api/user-update?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

MC1093912 states that no admin controls exist for this change, and the Outlook for iOS and Android app configuration keys documented at the time of writing (December 2026) include none for it, so the first row has no surface. The only lever an administrator has is the accuracy of the directory data the view draws on.

The second row edits that data in Microsoft Entra ID. It needs at least the User Administrator role. For users whose source of authority is Windows Server Active Directory, Microsoft says identity, contact info and job info must be updated there and take effect after the next synchronisation cycle. The Intune app protection and app configuration settings for **Save Contacts** govern export to the device's native Contacts app, not this view inside Outlook.

## Open questions

- Which directory fields does the enriched contact view show, and do they follow the profile card settings used elsewhere in Microsoft 365? Watch MC1093912 and the Outlook for iOS and Android FAQ.
- How does Outlook mobile decide that two contacts are identical, and can a user still see or recover a hidden duplicate?
- Does hiding duplicates in Outlook mobile change what is exported to the native Contacts app when Save Contacts is on?
- Will Microsoft add an app configuration key or admin setting to turn the enrichment or duplicate hiding off, given MC1093912 says none exists?

<!-- rationale
risk: Low. The change shows directory profile information inside Outlook mobile and hides identical duplicate contacts; it gives no new access to data or actions, though inaccurate directory data becomes more visible.
cost: Low. No separate licence or meter is published for this change; it comes with the Outlook for iOS and Android app, and the only cost shown is admin time to brief users and update help documentation.
impact: Medium. Every user who opens Contacts in Outlook for iOS or Android sees a changed list, because the change is on by default and no admin control exists; the roadmap item lists only Android and iOS.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] summary; Risk assessment: Change & support; Scope: Prerequisites; Governance guidance: At rollout / record: MC1093912 asks administrators to ensure users have the latest Outlook app after rollout, presented in Scope as a prerequisite. | Found: After the feature is rolled out, please ensure that users have updated to the latest version of Outlook for iOS or Outlook for Android. | Fix: Replace the first sentence of Scope's Prerequisites bullet with 'App update: MC1093912 asks administrators to ensure users have updated to the latest version after the feature rolls out.' The notice requests a post-rollout update rather than specifying a minimum supported build.
- [unsupported, minor] rationale: risk / behaviour: The enhancement gives no new access to data or actions. | Found: Searched: "Outlook mobile" "contact" "enrichment" pricing license meter permissions. Read roadmap, MC1093912, Outlook mobile FAQ and configuration reference; no statement guarantees no new data or action access. | Fix: Replace the risk rationale with 'Low. The change shows directory profile information inside Outlook mobile and hides identical duplicate contacts; inaccurate directory data may become more visible.'
- [contradicted, minor] front matter: impact; rationale: impact / consistency: A medium impact rating fits the briefing's on-by-default change to the Outlook mobile Contacts list. | Found: impact: "medium"; rationale: "Every user who opens Contacts in Outlook for iOS or Android sees a changed list, because the change is on by default". The assessment scale defines high as "most users, or a change to default behaviour". | Fix: Set impact to 'high' and replace the opening 'Medium.' in the impact rationale with 'High.'; retain the rest of the explanation.
- [contradicted, minor] Governance guidance: Before rollout; controls[1] / consistency: The controls table covers every directory field the governance checklist asks administrators to check. | Found: Checklist: "Check that job title, department and manager are filled in and correct". Directory control row: "Job title and department held for each user in the directory". | Fix: Replace the checklist instruction with 'Check that job title and department are filled in and correct in Microsoft Entra ID for staff, and correct synchronised users in Windows Server Active Directory instead.'
-->
