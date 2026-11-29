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
    note: "Default 3 days, settable from 0 to 14 days. Depending on the profile, the setting is under Deadline instead of Rollout configuration."
confidence: "high"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-08-10T22:43:02"
changes:
  - date: "2026-11-29"
    note: "New briefing: device selection criteria for cloud update profiles, channel moves by group assignment, and removal of Switch device update channel."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 76 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 76
  confirmed: 71
  unconfirmed: 1
  contradicted: 4
  attempts: 1
  hash: "d98c20825a00e64daead4c18e57c8ff9"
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
- No change: the feature assigns devices to update profiles and reads nothing new.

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
- Review channel distribution in Inventory before assigning built-in channel groups, so you know how many devices each group will onboard or move.
- Decide which Microsoft Entra groups will be assigned to each profile, and restrict who can change their membership, since membership now sets the update channel.
- Add devices that must stay outside cloud update, such as non-persistent virtual machines, to an exclude group under Cloud Update > Settings > Exclude groups.

### At rollout
- Open Device selection criteria on each profile and confirm which built-in channel groups were migrated onto it, and whether that matches your intended scope.
- Remove overlapping assignments between the Current and Monthly Enterprise profiles to avoid the faster-channel rule moving devices to Current Channel.
- Set the destination profile's update deadline before moving devices if the channel change must complete sooner.
- Replace any runbook step that used Switch device update channel in Inventory with an assignment on the destination profile.

### After rollout
- Track channel moves from each profile's Devices tab and investigate devices that stay on the old channel.
- Check that offboarded devices are picked up by the next update management source you expect.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which devices a cloud update profile manages, and so which update channel they are moved to</strong><br><small>Group</small><br><small class="controls__note">Add Microsoft Entra groups with + Add groups or built-in channel groups with + Add channels. Membership is evaluated at least once per day.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Cloud Update › profile › Settings › Device selection criteria <a href="https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-profiles-channels" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users or devices cloud update never manages, across all profiles</strong><br><small>Tenant</small><br><small class="controls__note">Exclude groups take the highest priority and need Microsoft Entra groups; excluded devices appear as excluded in Inventory within 24 hours.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Cloud Update › Settings › Exclude groups › Exclude specific groups of devices and/or users <a href="https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-exclusions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>How long users can postpone an update on a profile, and so how soon a channel move completes</strong><br><small class="controls__note">Default 3 days, settable from 0 to 14 days. Depending on the profile, the setting is under Deadline instead of Rollout configuration.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Cloud Update › profile › Settings › Rollout configuration › Update deadline <a href="https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-waves-deadline" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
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

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[2].note; Governance controls table / behaviour: The update deadline is settable from 0 to 14 days without a stated restriction from existing rollout-wave delays. | Found: For the Monthly Enterprise profile, the combined total for rollout wave delays and the update deadline can't exceed 25 days. | Fix: Replace 'Default 3 days, settable from 0 to 14 days' in controls[2].note and the rendered table with 'Default 3 days, settable from 0 to 14 days; for the Monthly Enterprise profile, the combined total of rollout-wave delays and the update deadline cannot exceed 25 days.' Retain the existing navigation qualification. Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-waves-deadline. | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-waves-deadline
- [unsupported, major] Risk assessment: Data exposure / behaviour: The feature reads nothing new. | Found: Searched: Microsoft 365 Apps cloud update device selection criteria data collection audit logging; cloud update reads data selection. Opened profiles-channels, enhancements, cloud-update and cloud-update-purview; none states that this change reads no new data. | Fix: Replace 'No change: the feature assigns devices to update profiles and reads nothing new' with 'The feature assigns devices to update profiles.' The sources establish assignment behaviour, not unchanged data collection.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls table / admin-path: Profile assignment is reached in Microsoft 365 Apps admin center through Cloud Update > profile > Settings > Device selection criteria. | Found: In the left navigation, expand Cloud Update, and then select the profile that you want to manage. On the profile page, select the Settings tab. Select Device selection criteria. | Fix: The path reaches the correct settings page but stops before adding an assignment. Extend it to 'Cloud Update > profile > Settings > Device selection criteria > + Add groups' for Microsoft Entra groups, or end with '+ Add channels' for built-in channel groups, as documented at https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-profiles-channels. | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-profiles-channels
- [supported, minor] controls[2].ui; controls[2].note; Governance controls table / admin-path: Update deadline is reached through Cloud Update > profile > Settings > Rollout configuration, with Deadline used instead depending on the profile. | Found: On the profile page, select the Settings tab. Select Deadline or Rollout configuration, depending on the profile. Adjust the Update deadline slider to the value that you want, and then select Save. | Fix: Make the path match the existing note: 'Cloud Update > profile > Settings > Deadline or Rollout configuration (depending on the profile) > Update deadline'. The cited page documents both alternatives. | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-waves-deadline
- [supported, minor] Open questions: Device selection criteria audit logging / absence: Neither the profile assignment page nor the enhancements page says whether Device selection criteria changes are recorded in a searchable audit log. | Found: Searched: cloud update Device selection criteria audit; Office 365 Management Activity API cloud update profile configuration schema device selection criteria groups. Opened profiles-channels, enhancements and cloud-update-purview; read schema excerpt. No criteria-specific audit property is listed. | Fix: Narrow the question and cite the published auditing documentation: 'Cloud update documents searchable audit records for profile configuration changes when auditing is enabled, but its published profile schema does not name Device selection criteria or its assigned groups. What assignment details are included in these records?' Cite https://learn.microsoft.com/microsoft-365-apps/admin-center/cloud-update-purview and https://learn.microsoft.com/office/office-365-management-api/office-365-management-activity-api-schema#cloud-update-profile-configuration-schema. Do not assert that this particular setting has no audit event.
- [contradicted, minor] Governance guidance: Before rollout, Inventory review / consistency: The checklist asks administrators to review Inventory channel distribution, but there is no Inventory monitoring row in the controls table. | Found: Review channel distribution in Inventory before assigning built-in channel groups ... Controls rows: profile device selection criteria; exclude groups; update deadline. | Fix: The Before rollout Inventory channel-distribution check has no corresponding controls row. Leave the table unchanged; remove this checklist bullet to resolve the checklist/table mismatch without adding an unverified row.
- [contradicted, minor] Governance guidance: Before rollout, group membership permissions / consistency: The checklist asks administrators to restrict group-membership permissions, but there is no group-permissions row in the controls table. | Found: Decide which Microsoft Entra groups will be assigned to each profile, and restrict who can change their membership ... Controls rows: profile device selection criteria; exclude groups; update deadline. | Fix: The instruction to restrict Microsoft Entra group-membership permissions has no corresponding controls row. Remove 'and restrict who can change their membership' from that checklist bullet; retain the existing discussion of group ownership elsewhere. Do not add a control row.
- [contradicted, minor] Governance guidance: After rollout, Devices tab / consistency: The checklist asks administrators to monitor each profile's Devices tab, but there is no corresponding monitoring row in the controls table. | Found: Track channel moves from each profile's Devices tab and investigate devices that stay on the old channel. Controls rows: profile device selection criteria; exclude groups; update deadline. | Fix: The After rollout Devices-tab monitoring step has no corresponding controls row. Leave the table unchanged; remove this checklist bullet to resolve the checklist/table mismatch without adding an unverified row.
-->
