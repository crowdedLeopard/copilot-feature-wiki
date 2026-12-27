---
title: "Microsoft 365 Apps cloud update: assign profiles and move update channels with device selection criteria"
slug: "m365-apps-cloud-update-simplified-channel-management"
roadmapId: 558250
topic: "modern-work"
products: ["Microsoft 365","Microsoft 365 app"]
summary: "Cloud update profiles now take Microsoft Entra groups or built-in channel groups, and assignment also moves a device to the profile's channel. Existing profiles migrated automatically; check the assignments and who controls the groups."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "June CY2026"
previewDate: "May CY2026"
risk: "medium"
cost: "low"
impact: "low"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Microsoft's cloud update requirements page says the user must be assigned Microsoft 365 A3 or A5, Microsoft 365 Business Standard or Business Premium, or Office 365 E3 or E5 or Microsoft 365 E3 or E5. No separate licence or price for device selection criteria is published."
audiences: ["m365-admin","service-owner"]
tags: ["cloud-update","microsoft-365-apps","inventory","entra-id"]
sources:
  - title: "Microsoft 365 Roadmap 558250"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=558250"
    kind: "roadmap"
  - title: "Profile and channel assignment"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-profiles-channels"
    kind: "learn"
  - title: "New changes coming to cloud update"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-enhancements"
    kind: "learn"
  - title: "Prepare to use cloud update"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-prepare"
    kind: "learn"
  - title: "Requirements for cloud update"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-requirements"
    kind: "learn"
  - title: "Configure exclusions"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-exclusions"
    kind: "learn"
  - title: "Configure rollout waves and update deadlines"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-waves-deadline"
    kind: "learn"
  - title: "Overview of the Microsoft 365 Apps admin center"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview"
    kind: "learn"
  - title: "Overview of cloud update"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update"
    kind: "learn"
videos: []
related: ["m365-apps-cloud-update-enhanced-rollout-waves","m365-apps-cloud-update-extended-rollback-support-for-monthly-enterprise-channel","m365-apps-cloud-update-export-improvements","m365-app-inventory-update-repair"]
controls:
  - governs: "Which devices a cloud update profile manages, and so which update channel they are moved to"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Cloud Update > profile > Settings > Device selection criteria"
      docs: "https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-profiles-channels"
    api: null
    note: "Add Microsoft Entra groups with + Add groups or built-in channel groups with + Add channels. Membership is evaluated at least once per day."
  - governs: "Which users or devices cloud update never manages, across all profiles"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Cloud Update > Settings > Exclude groups > Exclude specific groups of devices and/or users"
      docs: "https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-exclusions"
    api: null
    note: "Exclude groups take the highest priority and need Microsoft Entra groups; excluded devices appear as excluded in Inventory within 24 hours."
  - governs: "How long users can postpone an update on a profile, and so how soon a channel move completes"
    scope: "other"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Cloud Update > profile > Settings > Rollout configuration > Update deadline"
      docs: "https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-waves-deadline"
    api: null
    note: "Default 3 days, settable from 0 to 14 days; for the Monthly Enterprise profile, wave delays plus the deadline cannot exceed 25 days. Depending on the profile, it is under Deadline instead of Rollout configuration."
confidence: "high"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-08-10T22:43:02"
changes:
  - date: "2026-11-29"
    note: "New briefing: device selection criteria for cloud update profiles, channel moves by group assignment, and removal of Switch device update channel."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 76 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected: the update deadline note now gives the 25-day Monthly Enterprise limit on wave delays plus deadline; narrowed the data exposure line; removed three checklist steps that had no matching control row."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 75 statements not yet confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 76 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 81 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 81 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 81
  confirmed: 81
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "713840298bcd7338d0232ee2e2e5c49e"
---

## What's changing

Cloud update in the Microsoft 365 Apps admin center now decides which devices a profile manages through **Device selection criteria**, a profile-level setting where an admin assigns Microsoft Entra groups or built-in channel groups. Profiles exist for Current Channel and Monthly Enterprise Channel. Built-in channel groups are dynamic groups that cloud update creates and maintains, each holding every device in Inventory on that channel; admins cannot modify them.

Assignment and channel management are now one step. When an eligible device is assigned to a profile and is not already on that profile's channel, cloud update changes the device's target update channel to match, and keeps enforcing it. Profile assignment replaces the **Switch device update channel** control in Inventory, which is removed. Devices that are removed from all profile assignments are offboarded automatically and return to the next highest-priority management source for Microsoft 365 Apps. Cloud update evaluates group membership at least once per day.

For existing cloud update customers, Microsoft's page says existing profiles stay active and each active profile is migrated with its corresponding built-in channel group; exclusions, rollout waves, pause and rollback settings continue to apply. For tenants new to cloud update, profiles remain inactive until a group is assigned.

The roadmap item is **Launched**, with a preview date of May CY2026 and a target of June CY2026, for the Worldwide (Standard Multi-Tenant) cloud. Microsoft Learn lists this item under Message Center post MC1325406 and gives the rollout as May 2026 to June 2026, noting that the experience rolls out gradually and might not yet be in every tenant.

## Why it matters

Group membership is now a channel switch. Anyone who can change the membership of a Microsoft Entra group assigned to a profile can move devices between Current Channel and Monthly Enterprise Channel. Cloud update picks up membership changes at least once per day, makes the move under the destination profile's rollout configuration, and keeps enforcing it. Removing a device from every assignment offboards it, so tidying a group can quietly hand devices back to whatever other update management applies.

In tenants that already used cloud update, the change arrived without an admin doing anything: profiles were migrated with built-in channel groups, which onboard new devices that appear in Inventory on that channel. Expect new Monthly Enterprise or Current Channel devices to come under cloud update automatically. Scripts or runbooks that used **Switch device update channel** in Inventory need replacing with profile assignment.

## Risk assessment

**Data exposure**
- The feature assigns devices to update profiles.

**Security & identity**
- Assigned Microsoft Entra groups take the highest priority in conflict resolution, so the owners of those groups decide which channel a device lands on. Microsoft's prepare page advises confirming who has permission to maintain group membership.
- Managing cloud update needs a supported role; Office Apps Administrator is the least-privileged role Microsoft recommends, and Global Reader does not support cloud update.

**Autonomy & actions**
- Cloud update moves assigned devices to the profile's channel automatically and keeps enforcing it. The move happens when each device becomes eligible under the destination profile's rollout configuration, and channel change follows the assigned rollout wave.
- Where a device sits in several built-in channel groups, the faster channel wins, which can move devices to Current Channel unexpectedly. The exclude groups setting (see the table) keeps listed devices out of every profile.

**Change & support**
- The **Switch device update channel** control in Inventory is removed; help desk procedures that relied on it need replacing with profile assignment.
- Moved devices follow the destination profile's update deadline (default 3 days), which Microsoft says does not apply to New Outlook or Microsoft Teams.

## Cost and licensing

**Licence.** Microsoft's [cloud update requirements](https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-requirements) page says the user must be assigned one of: Microsoft 365 A3 or A5; Microsoft 365 Business Standard or Business Premium; Office 365 E3, Office 365 E5, Microsoft 365 E3 or Microsoft 365 E5. User objects in assigned Microsoft Entra groups must have a supported licence assigned. The same page lists Microsoft 365 operated by 21Vianet, Microsoft 365 GCC, and Microsoft 365 GCC High and DoD as not supported.

**Meter.** Microsoft's requirements page names no meter for cloud update, and no separate licence or price for device selection criteria is published.

**Indirect costs.** Admin time to design profile groups; network load when moved devices download updates from the Office Content Delivery Network (CDN), which Microsoft's prepare page asks admins to plan for.

## Scope

- **Who configures it:** admins with a supported Microsoft Entra role; Microsoft recommends Office Apps Administrator.
- **Devices:** Microsoft 365 Apps on Windows, with supported versions of Microsoft 365 Apps and Windows 10/11 or Windows Server. Devices must already appear in Inventory.
- **Groups:** device objects must be Microsoft Entra joined or hybrid joined; a single group should hold no more than 20,000 objects; nested groups are supported up to three levels deep.
- **Channels:** Current Channel and Monthly Enterprise Channel profiles.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant); the requirements page lists GCC, GCC High, DoD and 21Vianet plans as not supported.
- **Rollout:** gradual, May 2026 to June 2026 according to Microsoft Learn; the record lists Desktop and Web platforms.

## Governance guidance

### Before rollout
- Decide which Microsoft Entra groups will be assigned to each profile, since membership now sets the update channel.
- Add devices that must stay outside cloud update, such as non-persistent virtual machines, to an exclude group under Cloud Update > Settings > Exclude groups.

### At rollout
- Open Device selection criteria on each profile and confirm which built-in channel groups were migrated onto it, and whether that matches your intended scope.
- Remove overlapping assignments between the Current and Monthly Enterprise profiles to avoid the faster-channel rule moving devices to Current Channel.
- Set the destination profile's update deadline before moving devices if the channel change must complete sooner.
- Replace any runbook step that used Switch device update channel in Inventory with an assignment on the destination profile.

### After rollout
- Check that offboarded devices are picked up by the next update management source you expect.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which devices a cloud update profile manages, and so which update channel they are moved to</strong><br><small>Group</small><br><small class="controls__note">Add Microsoft Entra groups with + Add groups or built-in channel groups with + Add channels. Membership is evaluated at least once per day.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Cloud Update › profile › Settings › Device selection criteria <a href="https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-profiles-channels" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users or devices cloud update never manages, across all profiles</strong><br><small>Tenant</small><br><small class="controls__note">Exclude groups take the highest priority and need Microsoft Entra groups; excluded devices appear as excluded in Inventory within 24 hours.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Cloud Update › Settings › Exclude groups › Exclude specific groups of devices and/or users <a href="https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-exclusions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>How long users can postpone an update on a profile, and so how soon a channel move completes</strong><br><small class="controls__note">Default 3 days, settable from 0 to 14 days; for the Monthly Enterprise profile, wave delays plus the deadline cannot exceed 25 days. Depending on the profile, it is under Deadline instead of Rollout configuration.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Cloud Update › profile › Settings › Rollout configuration › Update deadline <a href="https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-waves-deadline" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

All three controls need a role that supports cloud update in the Microsoft 365 Apps admin center; Microsoft recommends Office Apps Administrator, and Global Reader does not support cloud update. Exclude groups apply at tenant level to every profile and take priority over Device selection criteria. Microsoft Learn documents no PowerShell or Microsoft Graph operation for cloud update profile assignment, exclude groups or update deadlines at the time of writing (November 2026). Whoever can change the membership of an assigned Microsoft Entra group effectively decides which channel its devices are on.

## Open questions

- Will Microsoft publish a Graph API or PowerShell cmdlet for cloud update profile assignment, so channel moves can be scripted and audited outside the portal? Watch the cloud update pages on Microsoft Learn.
- Are changes to Device selection criteria recorded in an audit log an admin can search? Neither the profile and channel assignment page nor the enhancements page says.
- When a device is offboarded and no other management source applies, which update channel and update behaviour does it keep? The page says only that it returns to the next highest-priority management source.
- Will Device selection criteria and built-in channel groups reach GCC, GCC High and DoD tenants? Watch Message center and the cloud update requirements page.

<!-- rationale
risk: Medium. Membership of an assigned Microsoft Entra group now decides a device's Office update channel, and migrated profiles carry built-in channel groups that onboard new devices on that channel automatically.
cost: Low. Cloud update needs one of the subscription plans Microsoft lists (Microsoft 365 E3 or E5, Office 365 E3 or E5, Business Standard or Premium, A3 or A5); the cost the sources show is admin time to plan groups.
impact: Low. Office Apps Administrators see the new Device selection criteria page; users notice when an assignment moves their device to another update channel.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls table; Governance guidance / admin-path: Profile assignment is reached in Microsoft 365 Apps admin center through Cloud Update > profile > Settings > Device selection criteria. | Found: On the profile page, select the Settings tab. 4. Select Device selection criteria. 5. Select + Add groups to add Microsoft Entra groups or select + Add channels to add built-in channel groups. | Fix: Extend controls[0].ui.path and its rendered table path to 'Cloud Update > profile > Settings > Device selection criteria > + Add groups'. Retain the note giving '+ Add channels' as the built-in channel group alternative, as documented at https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-profiles-channels. | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-profiles-channels
- [supported, minor] controls[1].ui; Governance controls table; Governance guidance / admin-path: Exclusions are reached in Microsoft 365 Apps admin center through Cloud Update > Settings > Exclude groups > Exclude specific groups of devices and/or users. | Found: In the left navigation, expand Cloud Update, and then select Settings. 3. On the Settings page, select Exclude groups. 4. Select Exclude specific groups of devices and/or users. 5. Select + Add group to list. | Fix: Extend controls[1].ui.path and its rendered table path to 'Cloud Update > Settings > Exclude groups > Exclude specific groups of devices and/or users > + Add group to list', as documented at https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-exclusions. | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-exclusions
- [supported, minor] Open questions: audit / absence: Neither the profile assignment page nor the enhancements page specifies whether Device selection criteria changes appear in an admin-searchable audit log. | Found: Searched: cloud update Device selection criteria profile configuration audit log; "Cloud Update profile configuration schema" "Device selection". Read assignment, enhancements and Purview pages and profile schema excerpt; searchable profile records exist but criteria are not named. | Fix: Replace the audit question with 'Which details of Device selection criteria changes appear in cloud update profile audit records? Microsoft documents searchable profile configuration audit records, but the published profile schema does not name assignment criteria.' Cite https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-purview and https://learn.microsoft.com/office/office-365-management-api/office-365-management-activity-api-schema#cloud-update-profile-configuration-schema.
-->
