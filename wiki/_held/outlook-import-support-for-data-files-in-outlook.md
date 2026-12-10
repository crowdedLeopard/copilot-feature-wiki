---
title: "Outlook for Mac: import PST data files"
slug: "outlook-import-support-for-data-files-in-outlook"
roadmapId: 405754
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook for Mac users can import mail, calendars, contacts and other mailbox data from PST files, announced in version 16.110. Organisations that restrict imports should check the DisableImport preference is deployed to their Macs."
status: "launched"
releasePhase: ["Current Channel","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Mac"]
targetDate: "June CY2026"
previewDate: "April CY2026"
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Comes with Outlook for Mac. Microsoft lists the Microsoft 365 and Office 365 subscriptions that include the Outlook desktop apps on Windows and Mac. Nothing specific to PST import is published."
audiences: ["m365-admin","security","compliance","end-user"]
tags: ["outlook","macos","migration","intune","microsoft-autoupdate","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 405754"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=405754"
    kind: "roadmap"
  - title: "Release notes for Office for Mac"
    url: "https://learn.microsoft.com/officeupdates/release-notes-office-for-mac"
    kind: "learn"
  - title: "Set preferences for Outlook for Mac"
    url: "https://learn.microsoft.com/microsoft-365-apps/mac/preferences-outlook"
    kind: "learn"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
  - title: "Outlook for Mac cannot import an ANSI .pst file"
    url: "https://learn.microsoft.com/troubleshoot/outlook/import-and-export/cannot-import-ansi-pst-file"
    kind: "learn"
  - title: "Whether Outlook for Mac users can import archive files (.olm and .pst) (Microsoft Intune admin center)"
    url: "https://learn.microsoft.com/intune/device-configuration/templates/configure-preference-file-macos"
    kind: "learn"
  - title: "Whether Outlook for Mac users can import archive files (.olm and .pst) (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/intune-deviceconfig-macoscustomappconfiguration-create?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["outlook-export-support-for-data-files-in-mac-outlook","intune-rbac"]
controls:
  - governs: "Whether Outlook for Mac users can import archive files (.olm and .pst)"
    scope: "other"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Manage devices > Configuration > Create > New policy > macOS > Templates > Preference file > Configuration settings > Property list file"
      docs: "https://learn.microsoft.com/intune/device-configuration/templates/configure-preference-file-macos"
    api:
      kind: "graph"
      call: "POST /beta/deviceManagement/deviceConfigurations"
      docs: "https://learn.microsoft.com/graph/api/intune-deviceconfig-macoscustomappconfiguration-create?view=graph-rest-beta"
    note: "Preference domain com.microsoft.Outlook, key DisableImport set to true; requires a configuration profile. Graph creates a macOSCustomAppConfiguration; the body sets bundleId and configurationXml. Applies per device."
confidence: "medium"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2026-08-06T21:59:36"
changes:
  - date: "2026-12-10"
    note: "New briefing: PST import in Outlook for Mac (version 16.110), with the DisableImport preference and how to deploy it through Intune."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 47 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-10"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 47
  confirmed: 44
  unconfirmed: 0
  contradicted: 3
  attempts: 1
  hash: "009ac1bfa488c819e1b0c7ac81531f88"
---

## What's changing

Outlook for Mac can now import PST files (Outlook Data Files, the format Outlook for Windows uses for local archives and exports). The roadmap item's whole description is: "This feature adds support for importing PST files into Outlook for Mac."

The Office for Mac release notes for version 16.110 (June 16, 2026) state: "Import PST is now available in Outlook for Mac, making it easy to import emails, calendars, contacts, and other mailbox data from PST files." Microsoft Learn has no page for the feature itself, so the release note and the roadmap item are the description; Microsoft has not published the import steps or where imported items are stored. The release notes for version 16.115 (November 10, 2026) add that OLM import is now supported for Mail and Contacts.

The roadmap item is **Launched**, with a preview target of April CY2026 and a general availability target of June CY2026, for Current Channel and Preview release phases.

## Why it matters

This gives Mac users a direct way to bring mail out of Windows Outlook archives and exports. Because the release note describes the option as available in Outlook for Mac, users on version 16.110 or later can import PST files unless an administrator has deployed the DisableImport preference, whose default is false. Expect the option to be in use already in tenants that update Macs through Microsoft AutoUpdate.

For most organisations this is welcome and needs only a note to the help desk. Organisations that keep old PST archives out of circulation, or that move users off PSTs as part of a records policy, should decide now whether Mac users may import them and enforce that with DisableImport.

## Risk assessment

**Data exposure**
- An import brings content from a PST file the user holds into Outlook for Mac. Microsoft has not said whether imported items go into the Exchange Online mailbox or stay local to the Mac, which decides whether retention policies and eDiscovery reach them. Test this on a pilot Mac before advising compliance teams.

**Security & identity**
- No change described: the release note and roadmap item say nothing about sign-in, permissions or which accounts can receive imported data.

**Autonomy & actions**
- The release note describes importing as something users do; Microsoft describes no automatic or scheduled import.

**Change & support**
- Users moving from Windows may ask the help desk how to import their archives. A Microsoft troubleshooting article for Outlook 2016 for Mac and Outlook for Mac 2011 says those versions cannot import .pst files saved in the older ANSI format; whether the same applies to the 16.110 import is not stated.

## Cost and licensing

- **Licence:** the feature is part of Outlook for Mac. The licensing page *Understand licensing in new Outlook for Windows* lists the Microsoft 365 and Office 365 subscriptions that include the Outlook desktop apps on Windows and Mac, for example Microsoft 365 Business Standard, Microsoft 365 E3 and Microsoft 365 Apps for enterprise. The Office for Mac release notes say some features they list are only available with a Microsoft 365 subscription; which licences include PST import specifically is not yet published.
- **Meter:** none is documented for this feature.
- **Indirect costs:** admin time to deploy a preference file through Microsoft Intune if imports are to be restricted. The Microsoft Graph API for Intune requires an active Intune licence for the tenant.

## Scope

- **Platform:** Mac, as the roadmap record lists it; announced in Outlook for Mac version 16.110.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists them.
- **Release phase:** Current Channel and Preview, as the roadmap record lists them. Office for Mac updates are available from Microsoft AutoUpdate (MAU).
- **Users:** Outlook for Mac users with a subscription that includes the desktop apps. Microsoft has not stated whether the import is in new Outlook for Mac, legacy Outlook for Mac, or both.
- **Roles:** deploying an Intune preference file needs an account with the **Policy and Profile Manager** built-in Intune role, and the Mac must be enrolled and managed by Intune.

## Governance guidance

### Before rollout
- Decide with records and compliance owners whether Mac users may import PST files, given any existing policy on retiring PST archives.
- Check whether your Macs already receive a configuration profile for the com.microsoft.Outlook domain that sets DisableImport to true.
- Brief the help desk that Outlook for Mac 16.110 and later offers PST import.

### At rollout
- Deploy DisableImport set to true through an Intune preference file to the device groups that must not import, if that is your decision.
- Test on a pilot Mac on 16.110 or later that DisableImport removes or blocks the Import PST option before relying on it.
- Test where imported items land (Exchange Online mailbox or local folders) and tell compliance owners the result.

### After rollout
- Check the preference file profile's deployment status in the Intune admin centre for the Macs in scope.
- Watch the Set preferences for Outlook for Mac page and the Office for Mac release notes for changes to the import settings.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Outlook for Mac users can import archive files (.olm and .pst)</strong><br><small class="controls__note">Preference domain com.microsoft.Outlook, key DisableImport set to true; requires a configuration profile. Graph creates a macOSCustomAppConfiguration; the body sets bundleId and configurationXml. Applies per device.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Manage devices › Configuration › Create › New policy › macOS › Templates › Preference file › Configuration settings › Property list file <a href="https://learn.microsoft.com/intune/device-configuration/templates/configure-preference-file-macos" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/deviceConfigurations</code> <a href="https://learn.microsoft.com/graph/api/intune-deviceconfig-macoscustomappconfiguration-create?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

DisableImport is a device-level preference in the com.microsoft.Outlook domain. Microsoft describes it as preventing users from importing archive files (.olm and .pst) and Outlook for Mac 2011 data, marks it as requiring a configuration profile (so setting it with the defaults command in Terminal has no effect), and gives its default as false. The keys can be set with Mac management (MDM) software such as Microsoft Intune or Jamf Pro. Intune property list files target the whole device, not individual users, and Intune does not validate the settings in the file, so test the profile before assigning it widely. The separate DisableExport preference covers export of .olm files and does not govern import.

## Open questions

- Does DisableImport block the Import PST option introduced in version 16.110, in both new and legacy Outlook for Mac? Watch the Set preferences for Outlook for Mac page.
- Do imported PST items go into the user's Exchange Online mailbox, where retention and eDiscovery apply, or into local folders on the Mac? Watch the Office for Mac release notes and Outlook for Mac support articles.
- Are there limits on PST size or format (such as ANSI files) for the new import? Watch Outlook for Mac support articles.
- Is PST import available to users on Office LTSC for Mac, or only with a Microsoft 365 subscription? Watch the Office for Mac release notes.

<!-- rationale
risk: Low. Users bring in data files they already hold rather than sending organisational data out, and Microsoft documents a managed preference, DisableImport, that prevents .pst import in Outlook for Mac.
cost: Low. The feature comes with Outlook for Mac, which Microsoft lists as included in Microsoft 365 and Office 365 plans with the desktop apps; the only added cost shown is admin time to deploy a preference file where imports are restricted.
impact: Low. Only Mac users who choose to import a PST file notice it, typically people moving mail from Windows Outlook or old archives.
-->

<!-- verifier-findings (2026-12-10, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing / absence: Microsoft has not published PST import steps for Outlook for Mac. | Found: Import a .pst file into legacy Outlook for Mac from Outlook for Windows On the Outlook for Mac File menu, select Import... Choose Outlook for Windows archive file (.pst), and then choose Continue. | Fix: Replace 'Microsoft has not published the import steps' with 'The version 16.110 release note does not give import steps for the newly announced option'. Microsoft already publishes steps explicitly for legacy Outlook for Mac at https://support.microsoft.com/office/import-a-pst-file-into-outlook-for-mac-from-outlook-for-windows-b4a6a1d6-94bb-4c85-a4fc-a83dc690e18c; do not imply that legacy instructions necessarily describe the new announcement. | Source: https://support.microsoft.com/office/import-a-pst-file-into-outlook-for-mac-from-outlook-for-windows-b4a6a1d6-94bb-4c85-a4fc-a83dc690e18c
- [contradicted, blocker] What's changing; Risk assessment: Data exposure; Open questions / absence: Microsoft has not said whether imported PST items go into the mailbox or remain local to the Mac. | Found: Import email messages, contacts, and other items into legacy Outlook for Mac Once imported, the archived content can be found in the On My Computer section of the Outlook navigation panes (Mail, Calendar, People, Tasks, and Notes). | Fix: Replace the blanket storage absence in What's changing and Data exposure with: 'Microsoft documents imported items under On My Computer in legacy Outlook for Mac; the version 16.110 release note does not state where its newly announced import option stores items.' Cite https://support.microsoft.com/office/import-email-messages-contacts-and-other-items-into-outlook-for-mac-6cc48404-a65c-4b8c-a12a-95a905249414. Narrow the storage question and pilot advice to the newly announced option rather than treating legacy storage as undocumented. | Source: https://support.microsoft.com/office/import-email-messages-contacts-and-other-items-into-outlook-for-mac-6cc48404-a65c-4b8c-a12a-95a905249414
- [contradicted, blocker] Scope: Users / absence: Microsoft has not stated whether PST import is in new Outlook for Mac, legacy Outlook for Mac, or both. | Found: Import a .pst file into legacy Outlook for Mac from Outlook for Windows | Fix: Replace the sentence with: 'The version 16.110 release note does not identify whether its announcement concerns new or legacy Outlook for Mac.' This preserves the unresolved scope of that announcement without denying Microsoft's explicit documentation of legacy PST import. | Source: https://support.microsoft.com/office/import-a-pst-file-into-outlook-for-mac-from-outlook-for-windows-b4a6a1d6-94bb-4c85-a4fc-a83dc690e18c
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Why it matters / behaviour: PST files are Outlook Data Files used by Outlook for Windows for archives and exports that can be transferred to Outlook for Mac. | Found: A .pst file is the data file used by Outlook for Windows to archive your email messages, contacts, calendar items, tasks, and notes. | Fix: Add https://support.microsoft.com/office/import-email-messages-contacts-and-other-items-into-outlook-for-mac-6cc48404-a65c-4b8c-a12a-95a905249414 to sources for the explanation of the PST format. | Source: https://support.microsoft.com/office/import-email-messages-contacts-and-other-items-into-outlook-for-mac-6cc48404-a65c-4b8c-a12a-95a905249414
- [supported, minor] Why it matters; Governance guidance: Before rollout / availability: Users on version 16.110 or later can import PST files unless an administrator has disabled importing. | Found: Import PST is now available in Outlook for Mac We often roll out features over a period of time. This allows us to ensure that things are working smoothly before releasing the feature to a wider audience. | Fix: Replace the version-based assurance in Why it matters with: 'The version 16.110 release notes announce PST import; Microsoft notes that features can roll out over time, so confirm availability on your Macs.' In the help-desk bullet, replace '16.110 and later offers PST import' with 'announced PST import in version 16.110'. Keep the separate documented DisableImport guidance. | Source: https://learn.microsoft.com/officeupdates/release-notes-office-for-mac
- [supported, minor] controls[0].ui; Governance controls: Admin UI / admin-path: The Intune route is Devices > Manage devices > Configuration > Create > New policy > macOS > Templates > Preference file > Configuration settings > Property list file. | Found: Select Devices > Manage devices > Configuration > Create > New policy. Platform: Select macOS Profile type: Select Templates > Preference file. In Basics, enter the following properties In Configuration settings, configure your settings Property list file | Fix: The printed choices are correct. Include the skipped Create button and Basics wizard page in both copies of the path: 'Devices > Manage devices > Configuration > Create > New policy > macOS > Templates > Preference file > Create > Basics > Configuration settings > Property list file'. Names, descriptions and Next buttons can remain omitted. | Source: https://learn.microsoft.com/intune/device-configuration/templates/configure-preference-file-macos
- [supported, minor] Risk assessment: Data exposure; Open questions / applicability: Exchange mailbox storage is relevant to whether Microsoft 365 retention policies can reach imported mailbox content. | Found: The Exchange mailboxes location supports retention for users' email, calendar, and other mailbox items, by applying retention settings at the level of a mailbox. | Fix: Cite https://learn.microsoft.com/purview/retention-settings for the retention-policy premise. Keep it as a statement about mailbox content and policy scope, not an assertion that all imported data automatically has a retention policy. | Source: https://learn.microsoft.com/purview/retention-settings
- [supported, minor] Risk assessment: Data exposure; Open questions / applicability: Exchange mailbox storage is relevant to whether Microsoft 365 eDiscovery can search imported content. | Found: If you use the organization-wide source All people and groups, the search covers all Exchange mailboxes, OneDrive, and SharePoint sites. | Fix: Cite https://learn.microsoft.com/purview/edisc-data-sources for the eDiscovery data-source premise. | Source: https://learn.microsoft.com/purview/edisc-data-sources
- [supported, minor] Governance guidance: After rollout / behaviour: Administrators can check the preference-file configuration profile's deployment status in Intune. | Found: After you create your device configuration policy, Intune provides reporting data. These reports show the status of a policy, like it being successfully assigned to devices, or if the policy shows a conflict. | Fix: Add https://learn.microsoft.com/intune/device-configuration/monitor-device-profile to sources for the deployment-status check. | Source: https://learn.microsoft.com/intune/device-configuration/monitor-device-profile
-->
