---
title: "Microsoft Teams: customise the file types blocked by Weaponizable File Protection"
slug: "microsoft-teams-customize-blocked-file-extensions-for-weaponizable-file-protection"
roadmapId: 571298
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams administrators can now replace Microsoft's list of blocked file extensions with their own. Tenants stay on the Microsoft-recommended list unless an admin changes it, and a custom list stops Microsoft's automatic list updates."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "December CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Except for joining Teams meetings anonymously, each user must have a Teams licence before they can use Teams (Manage Teams licenses). Microsoft Learn names no licence specific to Weaponizable File Protection or to customising it at the time of writing (December 2026)."
audiences: ["m365-admin","security","change-adoption"]
tags: ["teams","weaponizable-file-protection","admin-controls","powershell","governance"]
sources:
  - title: "MC1509801: (Updated) Microsoft Teams: Customize file extensions blocked by Weaponizable File Protection"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1509801"
    kind: "message-center"
  - title: "Weaponizable file protection in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/weaponizable-file-protection-teams"
    kind: "learn"
  - title: "Set-CsTeamsMessagingConfiguration"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration"
    kind: "learn"
  - title: "Use Microsoft Teams administrator roles to manage Teams"
    url: "https://learn.microsoft.com/microsoftteams/using-admin-roles"
    kind: "learn"
  - title: "Security detections report in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/security-detections-report"
    kind: "learn"
  - title: "Audit log activities"
    url: "https://learn.microsoft.com/purview/audit-log-activities#teams-activities"
    kind: "learn"
  - title: "Manage Teams licenses"
    url: "https://learn.microsoft.com/microsoftteams/user-access"
    kind: "learn"
  - title: "Microsoft Teams: Customize blocked file extensions for Weaponizable File Protection"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=571298"
    kind: "roadmap"
videos: []
related: ["microsoft-teams-malicious-url-protection-for-teams-chat-and-channels-for-gov-clouds","microsoft-teams-qr-code-protection-in-teams-messaging","external-access"]
controls:
  - governs: "Which file extensions are blocked (custom list)"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Messaging > Messaging settings > Messaging safety > file extensions list"
      docs: "https://learn.microsoft.com/microsoftteams/weaponizable-file-protection-teams"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMessagingConfiguration -FileTypeCustomizationSetting CustomBlockList -FileTypeBlockList <string[]>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration"
    note: "In the list, select Add or Delete. The protection toggle must be On. 1 to 250 extensions. Not available in GCC, GCCH and DOD per the reference."
  - governs: "Return to the Microsoft-recommended list and its updates"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Messaging > Messaging settings > Messaging safety > Reset to default"
      docs: "https://learn.microsoft.com/microsoftteams/weaponizable-file-protection-teams"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMessagingConfiguration -FileTypeCustomizationSetting MicrosoftRecommendedBlockList"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration"
    note: "Default value. Clears FileTypeBlockList. Resumes automatic updates to the recommended list."
  - governs: "Whether Weaponizable File Protection is on"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Messaging > Messaging settings > Messaging safety > Weaponizable file protection"
      docs: "https://learn.microsoft.com/microsoftteams/weaponizable-file-protection-teams"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMessagingConfiguration -FileTypeCheck Enabled|Disabled -Identity Global"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration"
    note: "On by default. The feature page uses -Identity Global; the reference says Identity also needs Tenant, which its syntax does not list."
  - governs: "Different blocked lists for different users or groups"
    scope: "user"
    ui: null
    api: null
    note: "No per-user or per-group list is documented; the reference says each tenant has a single, global collection of messaging settings."
confidence: "high"
created: "2026-11-16"
updated: "2026-12-23"
roadmapModified: "2026-12-23T00:13:59"
changes:
  - date: "2026-11-16"
    note: "First briefing for this roadmap item, covering the planned customisable block list and the PowerShell parameters already documented on Learn."
  - date: "2026-11-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 67 statements not yet confirmed"
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 62 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected: named the Teams Administrator role, the Security detections report and the TeamsAdminAction audit event, reworded the autonomy bullet, and set licensing to the Teams licence."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 68 statements not yet confirmed"
  - date: "2026-12-04"
    note: "Corrected: status now Rolling out; added the Teams admin center paths Learn now documents for customising and resetting the list, updated the toggle path, and noted the Identity/Tenant parameter discrepancy."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 67 statements confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 68 statements confirmed"
  - date: "2026-12-23"
    note: "Status now Launched; added Learn's statements that the protection is on by default, that a custom list holds 1 to 250 extensions, and that self-chats are excluded."
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 63 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 66 statements not yet confirmed"
version: 4
verification:
  status: "verified-with-gaps"
  date: "2026-12-28"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 66
  confirmed: 65
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "20f605a2f99712a2504e9d3b9f4eceac"
---

## What's changing

Teams administrators can choose which file extensions Weaponizable File Protection blocks, or keep the Microsoft-recommended list. The Learn page documents adding and removing extensions in the Teams admin center and setting a custom list with PowerShell.

The protection scans Teams messages in chats and channels for weaponizable file types. If a blocked type is detected, Teams stops the message being delivered and notifies the sender and recipients; both the attachment and the whole message are blocked, and the sender can edit the message to remove the file and resend it. The Learn page says the protection is turned on by default, does not apply to users' chats with themselves, and that the default list is automatically updated by Microsoft.

Microsoft's notice MC1509801 says organisations with the protection enabled continue on the Microsoft-recommended list by default and keep receiving Microsoft's updates to it. An organisation that customises the list uses its own list and no longer receives those updates automatically; administrators can reset to the recommended list at any time to resume them. The notice says the user experience will not change.

The roadmap item is Launched, with a target of December CY2026, for Worldwide (Standard Multi-Tenant), General Availability and Targeted Release, on Android, Desktop, iOS, Mac and Web. MC1509801 (updated 2 November 2026) gave General Availability as beginning in early December 2026 (previously early November) and expected to complete by mid-December 2026 (previously mid-November). It sets no act-by date and says no action is required.

## Why it matters

This moves a security decision from Microsoft to the tenant. Whoever owns Teams security now also owns the blocked-extension list if they customise it, including keeping it current: a custom list stops receiving Microsoft's updates, so an extension Microsoft later adds to the recommended list is not blocked in your tenant until you add it or reset.

If nobody acts, the tenant stays on the Microsoft-recommended list, as MC1509801 and the cmdlet reference's default value both state. Treat customisation as a deliberate decision: make it only where a business need, such as a team that has to exchange a blocked extension, outweighs the cost of owning the list.

## Risk assessment

**Data exposure**

- Removing an extension from a custom list lets Teams chats and channels carry that file type, because the protection blocks the extensions on the active list. Record who approved each removal.
- In conversations with external organisations, the Learn page says messages with blocked extensions are blocked for all when any participating organisation has the protection enabled. It does not say whose list applies when the organisations' lists differ (see Open questions).

**Security & identity**

- A custom list no longer receives Microsoft's automatic updates, so new malware-associated extensions need your own review. Reset to the recommended list to resume updates.
- A custom list cannot be empty: the cmdlet reference says `FileTypeBlockList` must contain at least one string when `CustomBlockList` is used, and the Learn page allows 1 to 250 extensions of up to 30 characters each.

**Autonomy & actions**

- Teams scans messages automatically and stops delivery when it detects a blocked file type; customising changes which types trigger that, not how it acts.

**Change & support**

- Microsoft's notice says users see no change. Expect support tickets only after you add or remove extensions, when a sender meets a blocked message or a file that used to be blocked now goes through.
- The list is part of the tenant's single messaging configuration, so one list serves all users.

## Cost and licensing

Except for joining Teams meetings anonymously, each user must have a Teams licence before they can use Teams ([Manage Teams licenses](https://learn.microsoft.com/microsoftteams/user-access)). The [Weaponizable File Protection page](https://learn.microsoft.com/microsoftteams/weaponizable-file-protection-teams) names no licence and no prerequisites, and neither the roadmap record nor MC1509801 mentions a charge. A licence requirement specific to customising the list is not yet published, so do not state in a budget request that it is free.

The cost the sources show is indirect: administrator time to decide, test and maintain a custom list, plus a short note to Teams users if you change it. Microsoft documents no meter or budget control for this feature at the time of writing (December 2026).

## Scope

The roadmap item lists Worldwide (Standard Multi-Tenant) as the only cloud, and Android, Desktop, iOS, Mac and Web. The Set-CsTeamsMessagingConfiguration reference notes that `FileTypeCustomizationSetting` and `FileTypeBlockList` are not available in GCC, GCCH and DOD.

The setting applies to the tenant: the Learn page says all users in the organisation have file protection applied to their Teams messages, and the cmdlet reference says each tenant is limited to a single, global collection of messaging settings. The customisation applies only when `FileTypeCheck` is Enabled, which is its default.

The Teams Administrator role can manage messaging and all org-wide settings in the Teams admin center and associated PowerShell controls ([Use Microsoft Teams administrator roles to manage Teams](https://learn.microsoft.com/microsoftteams/using-admin-roles)).

## Governance guidance

### Before rollout

- Compare the default extension list on the Learn page with the file types your teams exchange, and decide whether any blocked extension stops legitimate work.
- Name an owner for a custom list before creating one, because it stops receiving Microsoft's updates.
- Check whether external partners you chat with run the protection, since a blocked type is blocked for all participants when any organisation has it on.

### At rollout

- Confirm in the Teams admin center under Messaging safety that the protection is on and the tenant is still on the Microsoft-recommended list before changing anything.
- Change the list only with a written reason per extension, using Add or Delete in the file extensions list or `FileTypeCustomizationSetting` and `FileTypeBlockList`.
- Tell Teams users which extensions you removed or added, so a blocked message is not logged as a fault.

### After rollout

- Run the Security detections report in the Teams admin center to see weaponizable file detections after a change.
- Compare a custom list with the Learn page's published list each time Microsoft updates the page.
- Reset to the Microsoft-recommended list if nobody maintains the custom list; this clears `FileTypeBlockList` and resumes Microsoft's updates.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which file extensions are blocked (custom list)</strong><br><small>Tenant</small><br><small class="controls__note">In the list, select Add or Delete. The protection toggle must be On. 1 to 250 extensions. Not available in GCC, GCCH and DOD per the reference.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Messaging › Messaging settings › Messaging safety › file extensions list <a href="https://learn.microsoft.com/microsoftteams/weaponizable-file-protection-teams" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMessagingConfiguration -FileTypeCustomizationSetting CustomBlockList -FileTypeBlockList &lt;string[]&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Return to the Microsoft-recommended list and its updates</strong><br><small>Tenant</small><br><small class="controls__note">Default value. Clears FileTypeBlockList. Resumes automatic updates to the recommended list.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Messaging › Messaging settings › Messaging safety › Reset to default <a href="https://learn.microsoft.com/microsoftteams/weaponizable-file-protection-teams" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMessagingConfiguration -FileTypeCustomizationSetting MicrosoftRecommendedBlockList</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Weaponizable File Protection is on</strong><br><small>Tenant</small><br><small class="controls__note">On by default. The feature page uses -Identity Global; the reference says Identity also needs Tenant, which its syntax does not list.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Messaging › Messaging settings › Messaging safety › Weaponizable file protection <a href="https://learn.microsoft.com/microsoftteams/weaponizable-file-protection-teams" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMessagingConfiguration -FileTypeCheck Enabled|Disabled -Identity Global</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Different blocked lists for different users or groups</strong><br><small>User</small><br><small class="controls__note">No per-user or per-group list is documented; the reference says each tenant has a single, global collection of messaging settings.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The custom list takes effect only when `FileTypeCheck` is Enabled and `FileTypeCustomizationSetting` is `CustomBlockList`; setting `MicrosoftRecommendedBlockList` clears the custom list. The cmdlet reference lists both customisation parameters as not available in GCC, GCCH and DOD.

The Teams Administrator role can manage messaging and all org-wide settings in the Teams admin center and associated PowerShell controls. Microsoft Purview documents the TeamsAdminAction audit activity, logged when a Teams admin updates, adds or deletes Teams settings or configurations using PowerShell, the admin center or an API ([Audit log activities](https://learn.microsoft.com/purview/audit-log-activities#teams-activities)). The [Security detections report](https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/security-detections-report) (Analytics & reports > Protection reports) includes weaponizable file detections and exports to CSV.

## Open questions

- In an external chat where one organisation uses the default list and the other a custom one, which list decides whether a message is blocked? Watch the Learn page's External collaboration section.
- Is any licence beyond a Teams licence required for Weaponizable File Protection or for customising it? Watch the Learn page.
- What detail about `FileTypeCustomizationSetting` and `FileTypeBlockList` changes appears in TeamsAdminAction records? Watch the Audit log activities page and Message center.
- Will customisation reach GCC, GCC High and DoD, where the cmdlet reference says the parameters are not available? Watch the roadmap and the cmdlet reference.

<!-- rationale
risk: Low. Tenants stay on the Microsoft-recommended list unless an administrator customises it, so nothing weakens on arrival; the exposure comes from a custom list that blocks fewer types or misses Microsoft's later additions.
cost: Low. The only cost the sources show is administrator time to decide and maintain a list; users need a Microsoft Teams licence, and no licence or meter specific to this feature is published.
impact: Low. Microsoft's notice says the user experience does not change; administrators who choose to customise the list, and users affected by their changes, are the people who notice.
-->

<!-- verifier-findings (2026-12-28, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls: custom list row / admin-path: The custom list is at Teams admin center > Messaging > Messaging settings > Messaging safety > file extensions list. | Found: In the file extensions list, do the following: ... To add a file extension, select Add. In the Add extensions pane, search for or enter the file extensions that you want to add, and then select Add. | Fix: Finish the add route as 'Messaging > Messaging settings > Messaging safety > file extensions list > Add', retaining the existing note about Delete for removals. The cited Learn page gives these steps. | Source: https://learn.microsoft.com/microsoftteams/weaponizable-file-protection-teams
- [supported, minor] Governance controls: Security detections report path / admin-path: The Security detections report is under Teams admin center > Analytics & reports > Protection reports. | Found: In the left navigation of the Teams admin center, go to Analytics & reports > Protection reports. ... On the View reports tab, under Report, select Security detections. | Fix: Replace the parenthetical route with 'Analytics & reports > Protection reports > View reports > Report > Security detections', as documented at https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/security-detections-report. | Source: https://learn.microsoft.com/microsoftteams/teams-analytics-and-reports/security-detections-report
- [contradicted, minor] Governance guidance: After rollout; Governance controls / consistency: The governance checklist asks readers to run a report that is not represented in the controls table. | Found: Checklist: 'Run the Security detections report in the Teams admin center to see weaponizable file detections after a change.' The table contains only custom list, reset, protection on/off and different user/group lists. | Fix: Remove the checklist bullet 'Run the Security detections report in the Teams admin center to see weaponizable file detections after a change.' Keep the separately documented report reference in Governance controls; do not add a control row.
-->
