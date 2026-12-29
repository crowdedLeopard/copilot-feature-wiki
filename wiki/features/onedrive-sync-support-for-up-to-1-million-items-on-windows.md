---
title: "OneDrive: sync up to 1 million items on Windows"
slug: "onedrive-sync-support-for-up-to-1-million-items-on-windows"
roadmapId: 560549
topic: "modern-work"
products: ["OneDrive"]
summary: "Microsoft is raising the OneDrive sync limit on Windows from 300,000 to 1 million items per sync instance, per device, in a preview for Insiders-ring devices that meet hardware requirements. No action is needed unless you want devices in the preview."
status: "in-development"
releasePhase: ["Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop"]
targetDate: "December CY2026"
previewDate: "April CY2026"
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "The OneDrive service description says OneDrive is included in Microsoft 365 and Office 365 plans, in SharePoint plans, and as a standalone plan, with sync features in every plan family. No licence or price specific to the 1 million item limit is published."
audiences: ["m365-admin","service-owner","end-user"]
tags: ["onedrive","sync-app","windows-11","group-policy","sharepoint","performance","vdi","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 560549"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=560549"
    kind: "roadmap"
  - title: "Restrictions and limitations in OneDrive and SharePoint"
    url: "https://support.microsoft.com/en-us/office/restrictions-and-limitations-in-onedrive-and-sharepoint-64883a5d-228e-48f5-b3d2-eb39e07630fa"
    kind: "docs"
  - title: "IT Admins - Use OneDrive policies to control sync settings"
    url: "https://learn.microsoft.com/sharepoint/use-group-policy"
    kind: "learn"
  - title: "OneDrive service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/onedrive-for-business-service-description"
    kind: "learn"
  - title: "Recommended sync app configuration"
    url: "https://learn.microsoft.com/sharepoint/ideal-state-configuration"
    kind: "learn"
videos: []
related: ["onedrive-sync-support-for-up-to-1-million-items-on-macos","group-policy"]
controls:
  - governs: "Which OneDrive sync app update ring Windows devices use (Insiders is needed for the preview)"
    scope: "other"
    ui:
      surface: "Group Policy Management Editor"
      path: "Computer Configuration > Policies > Administrative Templates > OneDrive > Set the sync app update ring"
      docs: "https://learn.microsoft.com/sharepoint/use-group-policy"
    api:
      kind: "other"
      call: "[HKLM\\SOFTWARE\\Policies\\Microsoft\\OneDrive]\"GPOSetUpdateRing\"=dword:00000004"
      docs: "https://learn.microsoft.com/sharepoint/use-group-policy"
    note: "Sets the ring only, not the item limit. Value 4 is Insider, 5 Production, 0 Deferred. Applies to Group Policy and Intune; once enabled with a ring selected, users can't change it."
  - governs: "A setting to turn the 1 million item sync limit on or off"
    scope: "tenant"
    ui: null
    api: null
    note: "No such setting is documented at the time of writing (December 2026); eligibility depends on the Insiders ring and the device requirements."
confidence: "medium"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2026-04-22T23:30:25"
changes:
  - date: "2026-12-09"
    note: "First briefing: Windows sync limit rising from 300,000 to 1 million items in a preview for Insiders-ring devices that meet published hardware requirements."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 53 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 3 of 58 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 3 of 67 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 67
  confirmed: 63
  unconfirmed: 3
  contradicted: 1
  attempts: 0
  hash: "c1f5367b04935bc7dc3bd85238269423"
---

## What's changing

Microsoft is raising the number of items the OneDrive sync app can sync on Windows from the 300,000-item supported limit to 1 million items. Microsoft Support's page on OneDrive restrictions describes support for syncing up to 1,000,000 items per sync instance per device as available in public preview for Windows and macOS, and says the preview does not support virtual desktop infrastructure (VDI) environments.

To take part, a device needs the latest sync app with the OneDrive Insider program enabled, Windows 11 or Windows Server 2025, at least 8 GB of RAM (16 GB recommended), a solid-state drive, and an Intel i5, AMD Ryzen 5 or later or Snapdragon X Plus processor. Devices that do not meet these requirements continue to sync at the existing 300,000-item supported limit with no disruption. Microsoft has not stated whether the higher limit applies on its own to a qualifying Insiders device or needs a further setting.

The same page says performance is not yet optimised for syncing a high volume of read-only files or for accounts under legal hold, and that Microsoft is working on both.

The roadmap item is In development, with a preview date of April CY2026 and a target date of December CY2026, and lists the Preview release phase only. The support page already describes the preview as available, so the record and Microsoft's documentation differ on status. A General Availability date is not yet published.

## Why it matters

Outside the preview, Microsoft recommends syncing no more than 300,000 items in total across a user's cloud storage, and warns of performance issues above that. Teams with very large SharePoint libraries have had to narrow what they sync; on a qualifying preview device they can sync far more. The catch is that eligibility is per device, so two people syncing the same library can get different limits depending on hardware and update ring.

If you set no update ring policy, users can join the Insiders ring themselves from the sync app's settings, so some devices may enter the preview without IT choosing them. Microsoft has not stated what happens on arrival beyond the Insiders and hardware requirements. For most tenants the work is choosing whether to run a small, deliberate preview group and telling the helpdesk how eligibility works.

## Risk assessment

**Data exposure**
- No new data source: the change raises how many items a device can sync from libraries the user can already sync. More content held on a device means more on it to protect if that device is lost.

**Security & identity**
- No change to sign-in, permissions or sharing is described on the roadmap item or the support page.

**Autonomy & actions**
- No change: this is a sync capacity limit, not an agent or automated action.

**Change & support**
- Performance is not yet optimised for a high volume of read-only files or for accounts under legal hold, so users with either are poor first candidates for the preview.
- The Insiders ring brings builds that preview other new OneDrive features too, so preview devices may meet more than one change at once.
- Windows 10 is not among the listed operating systems, and VDI sessions and devices without an SSD do not qualify, which makes "why does my colleague's PC sync more" support cases likely during the preview.

## Cost and licensing

The OneDrive service description says OneDrive is included in Microsoft 365 and Office 365 plans, in SharePoint plans, and can be bought as a standalone plan, and its feature table marks sync features as available in standalone, small business, enterprise, education, government and nonprofit plans. The roadmap item and the support page name no further licence for the higher limit, and no licence, price or meter specific to it is published at the time of writing (December 2026).

Indirect costs are admin time to choose and track preview devices, helpdesk briefing, and any hardware upgrades for devices that lack an SSD, enough RAM or a qualifying processor. How much local disk space a 1 million item sync needs is not yet published.

## Scope

- **Users:** people syncing OneDrive or SharePoint libraries on Windows whose devices are on the Insiders ring and meet the requirements.
- **Platforms:** the roadmap lists Desktop. The support page names Windows 11 and Windows Server 2025 for Windows, and excludes VDI environments. A separate roadmap item covers macOS.
- **Clouds:** the roadmap lists Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD. The support page gives no rollout timing by cloud.
- **Release phase:** Preview, with a preview date of April CY2026 and a target date of December CY2026 (targets, not commitments).
- **Prerequisites:** the latest sync app with the OneDrive Insider program enabled; 8 GB RAM minimum (16 GB recommended); SSD; Intel i5, AMD Ryzen 5 or later, or Snapdragon X Plus; and Microsoft's recommended sync app configuration.

## Governance guidance

### Before rollout
- Identify users whose OneDrive or SharePoint libraries approach or exceed 300,000 items; on Windows, the Contains field in the OneDrive folder's Properties shows the local count.
- Check candidate devices against the published requirements (Windows 11 or Windows Server 2025, 8 GB RAM, SSD, qualifying processor) and leave VDI sessions out.
- Leave users with legal-hold accounts or many read-only files out of the first group.
- Decide whether users may join the Insiders ring themselves, and brief the helpdesk that devices outside the preview stay at 300,000 items.

### At rollout
- Set **Set the sync app update ring** to Insider for the chosen preview devices, narrowed with Group Policy security filtering, and keep everyone else on Production as Microsoft recommends.
- Set the same policy to Production for other devices if you do not want users joining the Insiders ring on their own.
- Record the hardware and sync app version of each preview device.

### After rollout
- Watch preview users for long Processing changes states and sync errors in large libraries, and report problems to Microsoft support.
- Check the roadmap item and the support page for a General Availability date and any change to the requirements.
- Plan hardware refreshes before General Availability if large-library users sit on devices that do not qualify.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which OneDrive sync app update ring Windows devices use (Insiders is needed for the preview)</strong><br><small class="controls__note">Sets the ring only, not the item limit. Value 4 is Insider, 5 Production, 0 Deferred. Applies to Group Policy and Intune; once enabled with a ring selected, users can't change it.</small></td><td data-label="Admin UI"><strong>Group Policy Management Editor</strong><br>Computer Configuration › Policies › Administrative Templates › OneDrive › Set the sync app update ring <a href="https://learn.microsoft.com/sharepoint/use-group-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>[HKLM\SOFTWARE\Policies\Microsoft\OneDrive]&quot;GPOSetUpdateRing&quot;=dword:00000004</code> <a href="https://learn.microsoft.com/sharepoint/use-group-policy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>A setting to turn the 1 million item sync limit on or off</strong><br><small>Tenant</small><br><small class="controls__note">No such setting is documented at the time of writing (December 2026); eligibility depends on the Insiders ring and the device requirements.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The update ring is the documented control that decides whether a Windows device can enter the preview; it does not set the item limit itself. Microsoft Learn documents no policy that turns the 1 million item limit on or off, or holds a qualifying device at 300,000 items, at the time of writing (December 2026). Eligibility rests on the Insiders ring and the device requirements.

When the update ring policy is enabled and a ring is selected, users cannot change it. When it is disabled or not configured, users can join the Insiders ring themselves. Setting it to Production or Deferred hides the **Get OneDrive Insider preview updates before release** checkbox on the sync app's **Settings > About** tab. The policy applies through Group Policy or Intune; OneDrive Group Policy objects work by writing registry keys on the computers they reach, and security filtering narrows a GPO to a subset of users or computers. See [/concepts/group-policy/](/concepts/group-policy/).

## Open questions

- Does the 1 million item limit switch on by itself for a qualifying device on the Insiders ring, or does it need a further setting? Watch the support page and Message center.
- When will the higher limit reach the Production ring, and will the hardware requirements change at General Availability?
- Will Microsoft provide a policy to hold devices at the 300,000-item limit, or to opt devices in without the Insiders ring? Watch the OneDrive Group Policy reference.
- What is the preview and General Availability timing for GCC, GCC High and DoD, which the roadmap lists but the support page does not schedule?
- How much local disk space and memory does a 1 million item sync use, and will VDI environments be supported later?

<!-- rationale
risk: Low. The change raises how many items a qualifying Windows device can sync from libraries users already reach; it adds no new data source or permission, and non-qualifying devices stay at 300,000 items.
cost: Low. Sync features come with the OneDrive plans in Microsoft 365, Office 365 and SharePoint; the cost is admin time and any hardware upgrades (SSD, 8 GB RAM) for devices that fall short.
impact: Low. Only users on the Insiders ring whose devices meet the requirements notice, and in practice those whose libraries approach or pass 300,000 items.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters / behaviour: Teams with very large SharePoint libraries have had to narrow what they sync. | Found: Searched: OneDrive large SharePoint libraries 300000 sync choose folders reduce number items. Read Restrictions and limitations and Recommended sync app configuration. They recommend reducing scope, but do not establish that teams historically had to do so. | Fix: Remove 'Teams with very large SharePoint libraries have had to narrow what they sync;' and start the remaining sentence 'On a qualifying preview device they can sync far more.'
- [unsupported, major] Risk assessment: Data exposure; rationale: risk / behaviour: The feature adds no new data reach beyond libraries the user could already sync. | Found: Searched: OneDrive one million items preview new data sources permissions sign in sharing changes; OneDrive million sync data sources unchanged permissions. Read the roadmap, restrictions and policy reference; none explicitly establishes unchanged data reach. | Fix: Replace the Data exposure bullet with 'The change raises the supported sync capacity. More content held on a device means more on it to protect if that device is lost.' Replace the risk rationale with 'Low. The roadmap describes a sync-capacity increase for qualifying Windows devices; non-qualifying devices stay at 300,000 items.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters / behaviour: Users can access the OneDrive Insider program in the sync app's settings. | Found: About OneDrive in Windows OneDrive Insider program offers you a chance to get prerelease versions of OneDrive. | Fix: Add 'How to access OneDrive settings', kind 'docs', to sources with URL https://support.microsoft.com/en-us/office/how-to-access-onedrive-settings-6173f176-fd9a-4a34-88f5-5646ec6f568b. | Source: https://support.microsoft.com/en-us/office/how-to-access-onedrive-settings-6173f176-fd9a-4a34-88f5-5646ec6f568b
- [unsupported, minor] rationale: risk / behaviour: The feature adds no new permission. | Found: Searched: OneDrive one million items preview new data sources permissions sign in sharing changes; OneDrive million sync data sources unchanged permissions. Read the roadmap, restrictions and policy reference; no statement guarantees unchanged permissions. | Fix: Replace the risk rationale with 'Low. The roadmap describes a sync-capacity increase for qualifying Windows devices; non-qualifying devices stay at 300,000 items.'
- [contradicted, minor] Governance guidance: At rollout; Governance controls table / consistency: Every control the governance checklist asks the reader to configure has a corresponding controls-table row. | Found: Checklist: 'narrowed with Group Policy security filtering'. Table rows: 'Which OneDrive sync app update ring Windows devices use' and 'A setting to turn the 1 million item sync limit on or off'. | Fix: Replace the first At rollout bullet with 'Set **Set the sync app update ring** to Insider for the chosen preview devices and keep everyone else on Production as Microsoft recommends.' Do not add a control row.
-->
