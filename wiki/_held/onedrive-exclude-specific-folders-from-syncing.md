---
title: "OneDrive sync app: exclude specific folders from syncing on Windows and Mac"
slug: "onedrive-exclude-specific-folders-from-syncing"
roadmapId: 567470
topic: "modern-work"
products: ["OneDrive"]
summary: "Folders such as developer tool folders can be kept on the device instead of uploading to OneDrive. Administrators can set folder-name rules by policy and decide whether users may change exclusions themselves."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac"]
targetDate: "August CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "prepare"
licensing:
  model: "included"
  notes: "The OneDrive service description lists Sync features and IT admin, security, and compliance features as available in stand-alone, small business, enterprise, education, government and nonprofit plans. Nothing specific to folder exclusion is published."
audiences: ["m365-admin","service-owner","compliance"]
tags: ["onedrive","sync-app","group-policy","intune","macos","admin-controls","policy"]
sources:
  - title: "IT Admins - Use OneDrive policies to control sync settings"
    url: "https://learn.microsoft.com/sharepoint/use-group-policy"
    kind: "learn"
  - title: "Deploy and configure the OneDrive sync app for Mac"
    url: "https://learn.microsoft.com/sharepoint/deploy-and-configure-on-macos"
    kind: "learn"
  - title: "OneDrive Sync Release Notes"
    url: "https://learn.microsoft.com/sharepoint/sync-release-notes"
    kind: "learn"
  - title: "OneDrive service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/onedrive-for-business-service-description"
    kind: "learn"
  - title: "Plan file sync for SharePoint and OneDrive in Microsoft 365"
    url: "https://learn.microsoft.com/sharepoint/plan-file-sync"
    kind: "learn"
  - title: "Add a property list file to macOS devices using Microsoft Intune"
    url: "https://learn.microsoft.com/intune/device-configuration/templates/configure-preference-file-macos"
    kind: "learn"
  - title: "OneDrive: Exclude specific folders from syncing"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=567470"
    kind: "roadmap"
videos: []
related: ["onedrive-admins-can-configure-a-group-policy-to-block-specific-folders-from-onedrive-sync","onedrive-command-line-tool-for-the-onedrive-sync-app","onedrive-improved-max-path-error-experience-on-desktop","onedrive-sync-support-for-up-to-1-million-items-on-macos"]
controls:
  - governs: "Which folder names the Windows OneDrive sync app does not upload"
    scope: "other"
    ui:
      surface: "Group Policy Management Editor"
      path: "Computer Configuration > Policies > Administrative Templates > OneDrive > Exclude specific kinds of folders from being uploaded"
      docs: "https://learn.microsoft.com/sharepoint/use-group-policy"
    api:
      kind: "other"
      call: "HKLM\\SOFTWARE\\Policies\\Microsoft\\OneDrive\\EnableODIgnoreFolderListFromGPO (list of folder-name strings)"
      docs: "https://learn.microsoft.com/sharepoint/use-group-policy"
    note: "Applies to devices in the Group Policy object's scope. Complete folder names, not case-sensitive, no wildcards. Sync app restart required."
  - governs: "Which folder names the Mac OneDrive sync app does not upload"
    scope: "other"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Manage devices > Configuration > Create > New policy > macOS > Templates > Preference file > Configuration settings > Property list file"
      docs: "https://learn.microsoft.com/intune/device-configuration/templates/configure-preference-file-macos"
    api:
      kind: "other"
      call: "EnableODIgnoreFolders key (array of folder-name strings) in /Library/Preferences/com.microsoft.OneDrive.plist"
      docs: "https://learn.microsoft.com/sharepoint/deploy-and-configure-on-macos"
    note: "Intune path is the general preference-file route; domain com.microsoft.OneDrive (standalone) or com.microsoft.OneDrive-mac (App Store). Needs the Policy and Profile Manager role."
  - governs: "Whether Windows users can add or remove their own sync exclusions"
    scope: "other"
    ui:
      surface: "Group Policy Management Editor"
      path: "Computer Configuration > Policies > Administrative Templates > OneDrive > Prevent users at your organization from changing the default ignored extension and folder lists"
      docs: "https://learn.microsoft.com/sharepoint/use-group-policy"
    api:
      kind: "other"
      call: "[HKLM\\SOFTWARE\\Policies\\Microsoft\\OneDrive]\"DisableChangesToODIgnoreList\"=dword:00000001"
      docs: "https://learn.microsoft.com/sharepoint/use-group-policy"
    note: "Work or school accounts only. Exclusions users added earlier aren't applied once enabled. Sync app restart required."
  - governs: "Whether Mac users can change which files and folders are excluded"
    scope: "other"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Manage devices > Configuration > Create > New policy > macOS > Templates > Preference file > Configuration settings > Property list file"
      docs: "https://learn.microsoft.com/intune/device-configuration/templates/configure-preference-file-macos"
    api:
      kind: "other"
      call: "DisableChangesToODIgnoreList key set to true in /Library/Preferences/com.microsoft.OneDrive.plist"
      docs: "https://learn.microsoft.com/sharepoint/deploy-and-configure-on-macos"
    note: "Work or school accounts only. Sync app restart required."
confidence: "medium"
created: "2026-11-28"
updated: "2026-11-28"
roadmapModified: "2026-09-15T23:00:36"
changes:
  - date: "2026-11-28"
    note: "New briefing: folder exclusion for the OneDrive sync app on Windows and Mac, with the Group Policy and Mac preference settings and the settings that lock user exclusions."
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 65 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-28"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 65
  confirmed: 60
  unconfirmed: 2
  contradicted: 3
  attempts: 1
  hash: "6b936be29bb10162ce4b142e39d4530b"
---

## What's changing

The OneDrive sync app for Windows and Mac can keep named folders on the device instead of uploading them to OneDrive or SharePoint. The roadmap item states that users will be able to exclude specific folders themselves, aimed at folders such as PowerShell modules, Visual Studio configuration and node modules, and that administrators can define folder exclusion rules for the organisation.

The administrator side is documented. On Windows it is the Group Policy setting **Exclude specific kinds of folders from being uploaded** (EnableODIgnoreFolderListFromGPO); on Mac it is the **EnableODIgnoreFolders** preference. Administrators enter complete folder names; matching isn't case-sensitive and wildcards aren't supported. Once set, the sync app doesn't upload new matching folders, nor new files created in an existing matching folder. No errors appear, and the folders remain in the local OneDrive folder. The setting doesn't retroactively remove a folder or its existing content from OneDrive or SharePoint, and the sync app must be restarted after it is enabled or changed.

On the user side, Microsoft's Mac reference describes **DisableChangesToODIgnoreList** as preventing users from changing which files and folders are excluded from upload, and the release notes announce self-service file exclusions for work or school accounts. Microsoft Learn does not describe the steps a user follows to exclude a folder at the time of writing (November 2026).

The roadmap item lists the change as Launched, General Availability, targeted for August CY2026, on Desktop and Mac in Worldwide (Standard Multi-Tenant). Microsoft's OneDrive sync release notes list **Exclude specific folders from syncing** among features gradually rolling out in build 26.134.0713.0007 (July 31, 2026) on the Windows and macOS production rings, and self-service file exclusions in build 26.139.0720.0007 (August 7, 2026).

## Why it matters

Developer folders such as node modules hold many small, regenerable files that add sync load and clutter OneDrive. Keeping them local is the purpose here. The trade-off is that anything in an excluded folder has no copy in OneDrive or SharePoint, so a broad rule, or a user excluding a folder that holds real work, leaves files on one disk, outside OneDrive version history and outside Microsoft Purview policies that act on OneDrive and SharePoint content.

If nobody acts, no folder is excluded by administrator policy: Microsoft's reference says that if the setting isn't configured, the sync app uploads all supported folders. Users can add and remove their own exclusions in OneDrive settings unless an administrator enables the setting that locks them, so the decision for most tenants is whether to leave exclusions to users or keep them under administrator control.

## Risk assessment

**Data exposure**
- No new exposure: excluded folders stay on the device. The concern is the reverse: content in an excluded folder is not uploaded, so OneDrive holds no copy of it if the device is lost.
- Removing a name from the folder rule can cause matching local content to begin uploading, as Microsoft's reference warns. Review that content before removing a rule.

**Security & identity**
- No change to sign-in or permissions is described. Treat folder exclusion as a sync filter, not as a data loss prevention control; Microsoft describes it as preventing the sync app from uploading matching folders.

**Autonomy & actions**
- No change: nothing acts on its own. The sync app skips matching folders without showing errors.

**Change & support**
- Users may report that a folder has not appeared on the web or another device, because skipped folders produce no error.
- Moving files that are already syncing into an excluded folder isn't supported, and existing synced content is not removed, so the rule does not clean up folders already in OneDrive.
- A Group Policy setting returned to **Not configured** leaves its registry key in place, so the change doesn't take effect; set **Enabled** or **Disabled** instead.

## Cost and licensing

The [OneDrive service description](https://learn.microsoft.com/office365/servicedescriptions/onedrive-for-business-service-description) lists **Sync features** and **IT admin, security, and compliance features** as available in stand-alone, small business, enterprise, education, government and nonprofit plans. The policy references and the service description publish no separate licence, meter or charge for folder exclusion.

Indirect costs are admin time to agree folder names with developers and content owners, to deploy the Windows Group Policy or the Mac preference file, and to handle support calls about folders that do not appear in OneDrive. Deploying the Mac preference through Microsoft Intune needs devices enrolled and managed by Intune.

## Scope

- **Users**: work or school accounts using the OneDrive sync app on Windows and Mac. The settings that lock user exclusions apply only to work or school accounts.
- **Clouds**: Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platforms**: Desktop (Windows) and Mac.
- **Rollout**: gradually rolling out from sync app build 26.134.0713.0007 (July 31, 2026) on the production rings, per the release notes.
- **Who configures it**: Windows settings through Group Policy; Mac settings through a .plist preference file, which in Microsoft Intune needs the **Policy and Profile Manager** built-in role.
- **Mac app editions**: the standalone sync app uses the domain com.microsoft.OneDrive and the Mac App Store app uses com.microsoft.OneDrive-mac.

## Governance guidance

### Before rollout
- Ask development teams which folder names they want kept local, and agree a list with content owners that contains no names business teams also use.
- Decide whether users may add their own exclusions or whether exclusions stay under administrator control.
- Tell users that excluded folders are not uploaded to OneDrive.

### At rollout
- Set **Exclude specific kinds of folders from being uploaded** in Group Policy for Windows devices, with the agreed names.
- Deploy the **EnableODIgnoreFolders** key in a macOS preference file through Microsoft Intune, using the domain that matches the sync app edition.
- Enable **Prevent users at your organization from changing the default ignored extension and folder lists** on Windows, or **DisableChangesToODIgnoreList** on Mac, if exclusions are to stay under administrator control.
- Restart the sync app, or plan for users to restart it, so the settings take effect.

### After rollout
- Check with the helpdesk for reports of folders missing from OneDrive on the web or other devices.
- Review local content before removing a name from the folder rule, since matching content can begin uploading.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which folder names the Windows OneDrive sync app does not upload</strong><br><small class="controls__note">Applies to devices in the Group Policy object's scope. Complete folder names, not case-sensitive, no wildcards. Sync app restart required.</small></td><td data-label="Admin UI"><strong>Group Policy Management Editor</strong><br>Computer Configuration › Policies › Administrative Templates › OneDrive › Exclude specific kinds of folders from being uploaded <a href="https://learn.microsoft.com/sharepoint/use-group-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>HKLM\SOFTWARE\Policies\Microsoft\OneDrive\EnableODIgnoreFolderListFromGPO (list of folder-name strings)</code> <a href="https://learn.microsoft.com/sharepoint/use-group-policy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which folder names the Mac OneDrive sync app does not upload</strong><br><small class="controls__note">Intune path is the general preference-file route; domain com.microsoft.OneDrive (standalone) or com.microsoft.OneDrive-mac (App Store). Needs the Policy and Profile Manager role.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Manage devices › Configuration › Create › New policy › macOS › Templates › Preference file › Configuration settings › Property list file <a href="https://learn.microsoft.com/intune/device-configuration/templates/configure-preference-file-macos" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>EnableODIgnoreFolders key (array of folder-name strings) in /Library/Preferences/com.microsoft.OneDrive.plist</code> <a href="https://learn.microsoft.com/sharepoint/deploy-and-configure-on-macos" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Windows users can add or remove their own sync exclusions</strong><br><small class="controls__note">Work or school accounts only. Exclusions users added earlier aren't applied once enabled. Sync app restart required.</small></td><td data-label="Admin UI"><strong>Group Policy Management Editor</strong><br>Computer Configuration › Policies › Administrative Templates › OneDrive › Prevent users at your organization from changing the default ignored extension and folder lists <a href="https://learn.microsoft.com/sharepoint/use-group-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>[HKLM\SOFTWARE\Policies\Microsoft\OneDrive]&quot;DisableChangesToODIgnoreList&quot;=dword:00000001</code> <a href="https://learn.microsoft.com/sharepoint/use-group-policy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Mac users can change which files and folders are excluded</strong><br><small class="controls__note">Work or school accounts only. Sync app restart required.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Manage devices › Configuration › Create › New policy › macOS › Templates › Preference file › Configuration settings › Property list file <a href="https://learn.microsoft.com/intune/device-configuration/templates/configure-preference-file-macos" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>DisableChangesToODIgnoreList key set to true in /Library/Preferences/com.microsoft.OneDrive.plist</code> <a href="https://learn.microsoft.com/sharepoint/deploy-and-configure-on-macos" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Folder exclusion is set on devices, not in the Microsoft 365 or SharePoint admin centres: Windows by Group Policy, Mac by a managed preference. The planning guide says file-type exclusions can also be configured in the SharePoint admin center.

On Windows, users can't change exclusions an administrator sets with the folder policy, even without the lock. Enabling the lock means exclusions users added earlier aren't applied. Each setting needs a sync app restart, and a Group Policy setting must be set to **Enabled** or **Disabled**, not returned to **Not configured**. Intune doesn't validate the settings in a property list file, so test the profile before assigning it.

## Open questions

- How does a user exclude a folder in OneDrive settings, and does the sync app show the user which folders are excluded? Watch the OneDrive sync release notes.
- Does the Windows lock setting block user-added folder exclusions as well as file extensions? The Windows reference describes users adding file extensions; watch the OneDrive policy reference.
- Do OneDrive sync health reports show folders skipped by an exclusion rule? Watch the sync health reports page.
- Will Microsoft add developer folder names to its default ignored list through service updates?

<!-- rationale
risk: Low. Excluded folders stay on the device and nothing new is exposed; the exposure is work kept out of OneDrive, which administrators can limit by locking user exclusions with DisableChangesToODIgnoreList.
cost: Low. The OneDrive service description lists sync and IT admin features in every plan type; the cost is admin time to agree folder names and deploy policy.
impact: Low. Only users who exclude folders, or devices given a folder rule, notice a change; developers with tool folders inside OneDrive are the main group.
-->

<!-- verifier-findings (2026-11-28, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters; Risk assessment: Data exposure / behaviour: Anything in an excluded folder has no copy in OneDrive or SharePoint. | Found: This setting doesn't retroactively remove a folder or its existing content from OneDrive or SharePoint. | Fix: Replace the blanket no-copy statements in Why it matters and Risk assessment with 'New folders and new files skipped by the exclusion rule are not uploaded by the sync app; existing cloud content is not removed.' | Source: https://learn.microsoft.com/sharepoint/use-group-policy
- [contradicted, blocker] Why it matters / behaviour: Anything in an excluded folder is outside OneDrive version history. | Found: This setting doesn't retroactively remove a folder or its existing content from OneDrive or SharePoint. | Fix: Remove 'outside OneDrive version history' from the blanket description of excluded-folder content; existing cloud content is unaffected. | Source: https://learn.microsoft.com/sharepoint/use-group-policy
- [contradicted, blocker] Why it matters / applicability: Anything in an excluded folder is outside Microsoft Purview policies that act on OneDrive and SharePoint content. | Found: All files stored in SharePoint (and SharePoint Embedded) or OneDrive sites can be retained by applying a retention policy or retention label. | Fix: Remove 'and outside Microsoft Purview policies that act on OneDrive and SharePoint content' from the blanket statement: exclusion does not remove previously synced files from cloud retention scope. | Source: https://learn.microsoft.com/purview/retention-policies-sharepoint
- [unsupported, major] Why it matters / behaviour: Developer folders such as node modules hold many small files. | Found: Searched: OneDrive developer node modules folders many small files regenerated sync performance. Read roadmap and returned sync troubleshooting material; no Microsoft product passage states this characteristic of node modules. | Fix: Replace the opening sentence with 'The roadmap identifies node modules and other developer tooling folders as examples of folders intended to stay local.'
- [unsupported, major] Why it matters / behaviour: The files in those developer folders are regenerable. | Found: Searched: OneDrive developer node modules folders many small files regenerated sync performance. Read roadmap and returned sync troubleshooting material; no Microsoft product passage establishes that these files are regenerable. | Fix: Remove 'regenerable' from the developer-folder description, or use the replacement opening sentence given for the small-file claim.
-->
