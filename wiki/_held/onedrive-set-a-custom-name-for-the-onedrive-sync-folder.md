---
title: "OneDrive sync app: Group Policy to set a custom name for the sync folder on Windows"
slug: "onedrive-set-a-custom-name-for-the-onedrive-sync-folder"
roadmapId: 557562
topic: "modern-work"
products: ["OneDrive"]
summary: "A new Group Policy lets administrators replace the \"OneDrive - {organization name}\" sync folder name on Windows with a shorter one. Nothing changes until it is enabled, and users already syncing must unlink and relink."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "April CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "The OneDrive service description lists sync features and IT admin features as available in all OneDrive plans, and OneDrive is included in Microsoft 365 and Office 365 plans. Microsoft publishes no licence statement specific to this policy."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["onedrive","sync-app","group-policy"]
sources:
  - title: "IT Admins - Use OneDrive policies to control sync settings"
    url: "https://learn.microsoft.com/sharepoint/use-group-policy"
    kind: "learn"
  - title: "OneDrive Sync Release Notes"
    url: "https://learn.microsoft.com/sharepoint/sync-release-notes"
    kind: "learn"
  - title: "OneDrive service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/onedrive-for-business-service-description"
    kind: "learn"
  - title: "OneDrive: Set a custom name for the OneDrive sync folder"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=557562"
    kind: "roadmap"
videos: []
related: ["onedrive-improved-max-path-error-experience-on-desktop","onedrive-admins-can-configure-a-group-policy-to-block-specific-folders-from-onedrive-sync","group-policy","onedrive-exclude-specific-folders-from-syncing"]
controls:
  - governs: "Name of the local OneDrive sync root folder on Windows"
    scope: "other"
    ui:
      surface: "Group Policy Management Editor"
      path: "Computer Configuration > Policies > Administrative Templates > OneDrive > Set a custom name for the OneDrive folder"
      docs: "https://learn.microsoft.com/sharepoint/use-group-policy"
    api:
      kind: "other"
      call: "[HKLM\\SOFTWARE\\Policies\\Microsoft\\OneDrive\\CustomSyncRootFolderName] \"TenantID\"=\"CustomFolderName\""
      docs: "https://learn.microsoft.com/sharepoint/use-group-policy"
    note: "Registry value the policy writes. Applies to new sync root folders; existing users must unlink and relink. Page marks it Applies to: Group Policy."
  - governs: "Default location of the OneDrive folder on Windows"
    scope: "user"
    ui:
      surface: "Group Policy Management Editor"
      path: "User Configuration > Policies > Administrative Templates > OneDrive > Set the default location for the OneDrive folder"
      docs: "https://learn.microsoft.com/sharepoint/use-group-policy"
    api:
      kind: "other"
      call: "[HKCU\\SOFTWARE\\Policies\\Microsoft\\OneDrive\\DefaultRootDir] \"1111-2222-3333-4444\"=\"{User path}\""
      docs: "https://learn.microsoft.com/sharepoint/use-group-policy"
    note: "Existing policy; Microsoft suggests it to shorten the path further. Replace 1111-2222-3333-4444 with the tenant ID."
  - governs: "Whether users can change the OneDrive folder location in OneDrive Setup"
    scope: "user"
    ui:
      surface: "Group Policy Management Editor"
      path: "User Configuration > Policies > Administrative Templates > OneDrive > Prevent users from changing the location of their OneDrive folder"
      docs: "https://learn.microsoft.com/sharepoint/use-group-policy"
    api:
      kind: "other"
      call: "[HKCU\\Software\\Policies\\Microsoft\\OneDrive\\DisableCustomRoot] \"1111-2222-3333-4444\"=dword:00000001"
      docs: "https://learn.microsoft.com/sharepoint/use-group-policy"
    note: "Existing policy; hides the Change location link in OneDrive Setup. It governs the folder's location, not its name."
confidence: "high"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-03-18T23:15:26"
changes:
  - date: "2026-12-07"
    note: "New briefing: Group Policy to set a custom OneDrive sync folder name on Windows, with its registry value, naming rules and relink steps."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 50 statements not yet confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 51 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-09"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 51
  confirmed: 48
  unconfirmed: 0
  contradicted: 3
  attempts: 1
  hash: "e7eb2f1b8503d42d6afb86eed57ed236"
---

## What's changing

Administrators can set the name of the local OneDrive sync root folder on users' Windows computers through a new Group Policy, **Set a custom name for the OneDrive folder**. By default the folder is named *OneDrive - {organization name}*; Microsoft's policy page says shortening it "increases the available path length for nested folders and files".

The policy is a Computer Configuration setting. The administrator enters the tenant ID as the value name and the custom folder name as the value, which writes `CustomSyncRootFolderName` under `HKLM\SOFTWARE\Policies\Microsoft\OneDrive`. OneDrive uses the name when it creates the sync root folder for new users. Users who are already syncing keep the old folder until they unlink and relink their account. If the policy is not configured, the default name is used; if it is disabled, the name reverts to *OneDrive - {organization name}* and users with the custom name must unlink and relink again. The page marks the policy "Applies to: Group Policy".

The name must have at least one character, cannot be "OneDrive", cannot contain characters invalid in Windows folder names, and the full sync root path cannot exceed 120 characters.

The roadmap item is Launched, General Availability, with a target of April CY2026, for Worldwide (Standard Multi-Tenant) on Desktop. The OneDrive sync release notes list the custom folder name among features gradually rolling out in Production ring build 26.032.0217.0003 (March 6, 2026) and in Deferred ring build 26.040.0301.0001 (June 1, 2026).

## Why it matters

Long sync paths cause max path errors, and the organisation's name in every synced path uses up characters before the first subfolder. This policy gives administrators a direct way to recover them, and it pairs with the existing policy that sets the default location of the folder.

Nothing changes if nobody acts: Microsoft's page says the default folder name is used when the policy is not configured. The cost of acting falls on existing users. The rename reaches them only after an unlink and relink, and Microsoft's steps ask them to stop folder backup first to avoid duplicated files. Expect anything that refers to the old local path, such as shortcuts or scripts, to need checking after the move.

## Risk assessment

**Data exposure**
- No change described: the policy page covers the local folder name, not what is synced or shared.

**Security & identity**
- No change described: the policy is a computer setting keyed to the tenant ID, and the page describes no change to sign-in.

**Autonomy & actions**
- Nothing acts on its own: OneDrive uses the name when it creates the sync root folder for new users, and existing users get it after they unlink and relink.

**Change & support**
- Existing users who relink without first stopping backup risk duplicated files. Microsoft's best practice is **Manage backup** > **Stop backup and choose where to keep files** > **Only in OneDrive**, then unlink, then relink.
- Disabling the policy later reverts the name and requires another unlink and relink for users on the custom name.
- Setting a GPO back to **Not configured** does not modify the registry key, so the change does not take effect; set the policy to **Disabled** to reverse it.

## Cost and licensing

The OneDrive service description lists **Sync features** and **IT admin, security, and compliance features** as available in all its plan columns (stand-alone, small business, enterprise, education, government, nonprofits), and states that OneDrive is included in Microsoft 365 and Office 365 plans, in SharePoint plans, and as a standalone plan. Microsoft publishes no licence statement specific to this policy.

Microsoft publishes no separate price or meter for this policy. The indirect costs are the time to deploy the updated administrative templates and the GPO, and helpdesk time for existing users who must stop backup, unlink and relink.

## Scope

- **Users:** users of the OneDrive sync app on Windows computers that receive the GPO. By default a GPO applies to all user and computer objects in the container it is linked to; security filtering narrows it.
- **Who gets the name:** new users when OneDrive creates the sync root folder; existing users after they unlink and relink.
- **Delivery:** the page marks the policy "Applies to: Group Policy". It is a Computer Configuration setting written to `HKLM`.
- **Clouds:** Worldwide (Standard Multi-Tenant), per the roadmap record.
- **Platforms:** Desktop, per the roadmap record; the roadmap item and the policy page describe Windows computers.
- **Prerequisites:** a sync app build that includes the feature (it appears in the release notes for 26.032.0217.0003 in the Production ring) and the OneDrive administrative template files from that build in the Central Store.

## Governance guidance

### Before rollout
- Decide whether the shorter name is worth an unlink and relink for existing users, or apply it only to new devices and new users.
- Choose a name that is not "OneDrive", uses only valid Windows folder characters and keeps the full sync root path within 120 characters.
- Copy the OneDrive .admx and .adml files from a sync app build that includes the feature into the domain Central Store.
- Consider pairing it with **Set the default location for the OneDrive folder** to shorten the path further, as Microsoft's best practices suggest.

### At rollout
- Enable **Set a custom name for the OneDrive folder** under Computer Configuration with the tenant ID as the value name and the folder name as the value.
- Link the GPO to a pilot organisational unit first and use security filtering to limit the computers it reaches.
- Brief existing users on the steps: **Stop backup and choose where to keep files**, choose **Only in OneDrive**, unlink, then relink and restart backup.

### After rollout
- Check `HKLM\SOFTWARE\Policies\Microsoft\OneDrive\CustomSyncRootFolderName` on pilot computers to confirm the value arrived.
- Check that shortcuts and scripts that use the old local path still work.
- To reverse the change, set the policy to **Disabled**, not **Not configured**, and plan another unlink and relink for affected users.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Name of the local OneDrive sync root folder on Windows</strong><br><small class="controls__note">Registry value the policy writes. Applies to new sync root folders; existing users must unlink and relink. Page marks it Applies to: Group Policy.</small></td><td data-label="Admin UI"><strong>Group Policy Management Editor</strong><br>Computer Configuration › Policies › Administrative Templates › OneDrive › Set a custom name for the OneDrive folder <a href="https://learn.microsoft.com/sharepoint/use-group-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>[HKLM\SOFTWARE\Policies\Microsoft\OneDrive\CustomSyncRootFolderName] &quot;TenantID&quot;=&quot;CustomFolderName&quot;</code> <a href="https://learn.microsoft.com/sharepoint/use-group-policy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Default location of the OneDrive folder on Windows</strong><br><small>User</small><br><small class="controls__note">Existing policy; Microsoft suggests it to shorten the path further. Replace 1111-2222-3333-4444 with the tenant ID.</small></td><td data-label="Admin UI"><strong>Group Policy Management Editor</strong><br>User Configuration › Policies › Administrative Templates › OneDrive › Set the default location for the OneDrive folder <a href="https://learn.microsoft.com/sharepoint/use-group-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>[HKCU\SOFTWARE\Policies\Microsoft\OneDrive\DefaultRootDir] &quot;1111-2222-3333-4444&quot;=&quot;{User path}&quot;</code> <a href="https://learn.microsoft.com/sharepoint/use-group-policy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can change the OneDrive folder location in OneDrive Setup</strong><br><small>User</small><br><small class="controls__note">Existing policy; hides the Change location link in OneDrive Setup. It governs the folder's location, not its name.</small></td><td data-label="Admin UI"><strong>Group Policy Management Editor</strong><br>User Configuration › Policies › Administrative Templates › OneDrive › Prevent users from changing the location of their OneDrive folder <a href="https://learn.microsoft.com/sharepoint/use-group-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>[HKCU\Software\Policies\Microsoft\OneDrive\DisableCustomRoot] &quot;1111-2222-3333-4444&quot;=dword:00000001</code> <a href="https://learn.microsoft.com/sharepoint/use-group-policy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The custom name policy takes effect only when OneDrive creates the sync root folder, so the GPO alone does not move existing users. Both the name and the default location are keyed to the tenant ID. Microsoft's page notes that returning a OneDrive policy to **Not configured** leaves the registry key in place; use **Disabled** to revert. The custom name is a Computer Configuration policy written to `HKLM`, while the default location and the setting that hides **Change location** in OneDrive Setup are User Configuration policies written to `HKCU`, so check that the GPO links reach both the computer and the user objects.

## Open questions

- Will Microsoft add **Set a custom name for the OneDrive folder** to the Intune delivery options, given the page marks it "Applies to: Group Policy" while most neighbouring policies list Intune as well? Watch the policy page.
- Will a macOS equivalent follow? The roadmap item and the policy page describe Windows only.
- What is the earliest sync app build that honours the policy on every ring? The release notes list it as gradually rolling out.
- Will Microsoft provide a way to rename the folder for existing users without an unlink and relink? Watch Message center and the release notes.

<!-- rationale
risk: Low. The policy changes only the local folder name and does nothing until an administrator enables it; the main hazard is duplicated files if existing users relink without following Microsoft's steps.
cost: Low. Sync and IT admin features are listed for every OneDrive plan in the OneDrive service description; the cost is admin time and supporting users through an unlink and relink.
impact: Low. Only tenants that enable the policy see a change; new users get the custom name at setup, and existing users notice it only after they unlink and relink.
-->

<!-- verifier-findings (2026-12-09, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Change & support; Governance guidance: At rollout / admin-path: The backup procedure starts at Manage backup, or at Stop backup and choose where to keep files, without identifying how to reach those controls. | Found: Go to OneDrive settings and click on Manage backup button. Click on Stop backup and choose where to keep files. Choose Only in OneDrive | Fix: In Risk assessment, give the route as 'OneDrive settings > Manage backup > Stop backup and choose where to keep files > Only in OneDrive'. In the At rollout bullet beginning 'Brief existing users', use the same full route before 'unlink, then relink and restart backup'. This restores the starting settings page omitted from both procedures, as documented at https://learn.microsoft.com/sharepoint/use-group-policy. | Source: https://learn.microsoft.com/sharepoint/use-group-policy
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Scope: Prerequisites; Governance guidance: Before rollout / behaviour: Microsoft's deployment procedure places the templates in the domain Central Store. | Found: Paste the .admx file in your domain's Central Store ... and the .adml file in the appropriate language subfolder ... or use your local policy store under %windir%\policydefinitions. | Fix: In Scope: Prerequisites, replace 'the OneDrive administrative template files from that build in the Central Store' with 'the OneDrive administrative template files from that build in the domain Central Store or the local policy store under %windir%\policydefinitions', as documented at https://learn.microsoft.com/sharepoint/use-group-policy. | Source: https://learn.microsoft.com/sharepoint/use-group-policy
- [contradicted, minor] Governance guidance: At rollout; Governance controls / consistency: The rollout checklist instructs administrators to use security filtering without a corresponding controls-table row. | Found: use security filtering to limit the computers it reaches ... Controls: Name of the local OneDrive sync root folder; Default location of the OneDrive folder; Whether users can change the OneDrive folder location | Fix: The At rollout bullet 'Link the GPO to a pilot organisational unit first and use security filtering to limit the computers it reaches' names security filtering, which has no controls-table row. Remove 'and use security filtering to limit the computers it reaches' from that bullet; no new row is requested.
- [contradicted, minor] Governance guidance: At rollout; Governance controls / consistency: The rollout checklist tells users to stop and restart backup without a backup-control row in the controls table. | Found: Stop backup and choose where to keep files ... relink and restart backup. ... Controls: Name of the local OneDrive sync root folder; Default location of the OneDrive folder; Whether users can change the OneDrive folder location | Fix: The At rollout bullet beginning 'Brief existing users on the steps' names the backup control, which has no controls-table row. Replace that bullet with 'Brief existing users on the Microsoft best-practice procedure described in Risk assessment.' Keep the corrected full backup route in Risk assessment; no new row is requested.
-->
