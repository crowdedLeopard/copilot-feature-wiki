---
title: "Outlook for Mac: export mailbox data to PST files"
slug: "outlook-export-support-for-data-files-in-mac-outlook"
roadmapId: 566203
topic: "modern-work"
products: ["Outlook"]
summary: "Microsoft plans to let Outlook for Mac users export PST data files. Microsoft has not stated what happens on arrival; organisations that restrict local mail exports should review the DisableExport preference, which Microsoft documents only for .olm files."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["GCC","GCC High","DoD"]
platforms: ["Mac"]
targetDate: "September CY2026"
previewDate: "August CY2026"
risk: "medium"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft lists the Microsoft 365 and Office 365 subscriptions that include the Outlook desktop apps on Windows and Mac. Nothing specific to PST export is published."
audiences: ["m365-admin","security","compliance"]
tags: ["outlook","macos","data-export","intune","migration","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 566203"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=566203"
    kind: "roadmap"
  - title: "Set preferences for Outlook for Mac"
    url: "https://learn.microsoft.com/microsoft-365-apps/mac/preferences-outlook"
    kind: "learn"
  - title: "Add a property list file to macOS devices using Microsoft Intune"
    url: "https://learn.microsoft.com/intune/device-configuration/templates/configure-preference-file-macos"
    kind: "learn"
  - title: "Create macOSCustomAppConfiguration"
    url: "https://learn.microsoft.com/graph/api/intune-deviceconfig-macoscustomappconfiguration-create?view=graph-rest-beta"
    kind: "learn"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
  - title: "Release notes for Office for Mac"
    url: "https://learn.microsoft.com/officeupdates/release-notes-office-for-mac"
    kind: "learn"
  - title: "Mailbox imports and exports in Exchange Server"
    url: "https://learn.microsoft.com/exchange/recipients/mailbox-import-and-export/mailbox-import-and-export"
    kind: "learn"
videos: []
related: ["outlook-support-for-auto-expanding-archives","archive-mailboxes"]
controls:
  - governs: "Whether Outlook for Mac users can export archive files (documented for .olm; PST not stated)"
    scope: "other"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Devices > Manage devices > Configuration > Create > New policy > macOS > Templates > Preference file > Configuration settings > Property list file"
      docs: "https://learn.microsoft.com/intune/device-configuration/templates/configure-preference-file-macos"
    api:
      kind: "graph"
      call: "POST /beta/deviceManagement/deviceConfigurations"
      docs: "https://learn.microsoft.com/graph/api/intune-deviceconfig-macoscustomappconfiguration-create?view=graph-rest-beta"
    note: "Existing control. Preference domain com.microsoft.Outlook, key DisableExport set to true (documented for .olm). Graph creates a macOSCustomAppConfiguration; the body sets bundleId and configurationXml. Applies per device."
confidence: "low"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2026-06-16T23:00:10"
changes:
  - date: "2026-12-09"
    note: "New briefing: planned PST export in Outlook for Mac, with the existing DisableExport preference (documented for .olm) and how to deploy it through Intune."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 43 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-09"
    note: "Corrected: removed the claims that no admin action is required and that nothing happens until a user exports; Microsoft has not stated what happens on arrival. Added the Exchange mailbox import and export page as a source."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 44 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 44 statements not yet confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 44 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 51 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 51
  confirmed: 51
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "a798bfc718ba9af09e3236eb24d3de98"
---

## What's changing

Microsoft plans to add support for exporting PST files (Outlook Data Files) in Outlook for Mac. The roadmap item's whole description is: "This feature adds support for exporting PST files into Outlook for Mac."

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. Microsoft has not stated what can be exported, which version of Outlook for Mac gets it, or what happens on arrival. The Office for Mac release notes announced **Import PST** in version 16.110 (June 16, 2026) and OLM import for Mail and Contacts in version 16.115 (November 10, 2026); at the time of writing (December 2026) they announce no PST export.

The roadmap item is **In development**, with a preview target of August CY2026 and a general availability target of September CY2026. Both targets have passed without the status moving, so treat the dates as out of date and watch the release notes.

## Why it matters

PST export gives Mac users another way to take Outlook data out into a file they hold. Organisations that already restrict local archive exports on Macs need to know whether their existing setting will cover the new format. Microsoft documents the Outlook for Mac **DisableExport** preference as preventing export of archive files (.olm), and the import counterpart, **DisableImport**, as covering both .olm and .pst. Until Microsoft says whether DisableExport also blocks PST, a tenant that relies on it should test it rather than assume.

Microsoft has not stated whether the option appears for all users on arrival. No source says existing behaviour changes.

## Risk assessment

**Data exposure**
- An export produces a data file the user holds outside the mailbox. The documented control, the DisableExport preference, is described for .olm archive files; whether it also stops PST export is not stated (see Governance controls).

**Security & identity**
- No change described: the roadmap item says nothing about sign-in, permissions or which mailboxes can be exported.

**Autonomy & actions**
- The roadmap does not describe the export workflow or any autonomous actions.

**Change & support**
- Help desks may be asked how to move mail between Mac and Windows once the option ships. Microsoft has not published a support article for the export steps, so expect questions until it does.

## Cost and licensing

- **Licence:** Microsoft's licensing page for Outlook lists the Microsoft 365 and Office 365 subscriptions that include the Outlook desktop apps on Windows and Mac (for example Microsoft 365 Business Standard, Microsoft 365 E3 and Microsoft 365 Apps for enterprise). Nothing specific to PST export is published.
- **Meter:** none is documented for this feature.
- **Indirect costs:** admin time to test DisableExport against PST export, and, where a restriction is wanted, to deploy a preference file through Microsoft Intune. The Microsoft Graph API for Intune requires an active Intune licence for the tenant.

## Scope

- **Platform:** Mac, as the roadmap record lists it.
- **Clouds:** GCC, GCC High and DoD, as the roadmap record lists them.
- **Release phase:** Preview, then General Availability; preview targeted for August CY2026 and general availability for September CY2026.
- **Users:** Outlook for Mac users with a subscription that includes the desktop apps. Microsoft has not stated whether the feature is limited to new Outlook for Mac or legacy Outlook for Mac.
- **Roles:** deploying an Intune preference file needs an account with the **Policy and Profile Manager** built-in Intune role.

## Governance guidance

### Before rollout
- Decide whether Mac users should be allowed to export mailbox data to local files, and record the decision with your security and compliance owners.
- Check whether your Macs already receive an Intune preference file for the com.microsoft.Outlook domain that sets DisableExport to true.
- Plan how users moving between Mac and Windows will be told about PST export once Microsoft announces it in the Office for Mac release notes.

### At rollout
- Test PST export on a pilot Mac that has DisableExport set to true, and confirm whether the option is blocked before relying on the preference.
- Deploy DisableExport through an Intune preference file to the device groups that must not export, if your decision was to restrict exports.

### After rollout
- Watch the Set preferences for Outlook for Mac page for a change to the DisableExport description or a new PST-specific key.
- Check the preference file profile's deployment status in Intune for the Macs in scope.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Outlook for Mac users can export archive files (documented for .olm; PST not stated)</strong><br><small class="controls__note">Existing control. Preference domain com.microsoft.Outlook, key DisableExport set to true (documented for .olm). Graph creates a macOSCustomAppConfiguration; the body sets bundleId and configurationXml. Applies per device.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Devices › Manage devices › Configuration › Create › New policy › macOS › Templates › Preference file › Configuration settings › Property list file <a href="https://learn.microsoft.com/intune/device-configuration/templates/configure-preference-file-macos" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/deviceManagement/deviceConfigurations</code> <a href="https://learn.microsoft.com/graph/api/intune-deviceconfig-macoscustomappconfiguration-create?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- **DisableExport is documented for .olm only.** Its description is "Prevent users from being able to export archive files (.olm)". Whether it also covers PST export is not stated; test it before relying on it.
- **It needs a configuration profile.** The preferences page marks DisableExport as requiring a Configuration Profile, and says the defaults command is ineffective for such keys. Intune preference files target the entire device, not individual users.
- **Roles:** creating the Intune profile needs the Policy and Profile Manager built-in role; the Graph call needs the DeviceManagementConfiguration.ReadWrite.All permission.
- Microsoft Learn documents no tenant-wide or Exchange-side setting for PST export from Outlook for Mac at the time of writing (December 2026).

## Open questions

- Does the DisableExport preference block PST export as well as .olm export, or will Microsoft add a separate key? Watch the Set preferences for Outlook for Mac page.
- Is PST export coming to new Outlook for Mac, legacy Outlook for Mac, or both?
- Will the export option be available to all users on arrival, and which content (mail, calendar, contacts) can be exported?
- When will the feature ship, given that the September CY2026 target has passed with the item still In development? Watch the Office for Mac release notes and Message center.

<!-- rationale
risk: Medium. Users get a new way to copy mailbox data into a local file, and the documented DisableExport preference is described as covering .olm archive files, with no statement on PST.
cost: Low. Outlook for Mac comes with the Microsoft 365 subscriptions that include the desktop apps; the only cost the sources show is admin time to test and, if wanted, deploy a preference file through Intune.
impact: Low. The roadmap describes a Mac export capability; no source says existing behaviour changes.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls table / admin-path: The printed Intune path reaches the macOS Preference file profile's Property list file control. | Found: Select Devices > Manage devices > Configuration > Create > New policy. Platform: Select macOS. Profile type: Select Templates > Preference file. Select Create. In Basics, enter the following properties. In Configuration settings, configure your settings: Property list file | Fix: Set controls[0].ui.path and the rendered table path to 'Devices > Manage devices > Configuration > Create > New policy > macOS > Templates > Preference file > Create > Basics > Configuration settings > Property list file', following https://learn.microsoft.com/intune/device-configuration/templates/configure-preference-file-macos. | Source: https://learn.microsoft.com/intune/device-configuration/templates/configure-preference-file-macos
-->
