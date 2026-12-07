---
title: "Outlook: schedule meetings through Copilot chat in classic Outlook for Windows"
slug: "outlook-scheduling-with-copilot-chat-in-classic-outlook-for-windows"
roadmapId: 542185
topic: "modern-work"
products: ["Outlook"]
summary: "Users of classic Outlook for Windows with a Microsoft 365 Copilot licence can ask Copilot chat to find times, book rooms, draft agendas and send invites. It has launched; there is no scheduling-specific admin switch, so plan communication."
status: "launched"
releasePhase: ["Current Channel","General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "March CY2026"
previewDate: "January CY2026"
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Included with the Microsoft 365 Copilot licence: the roadmap item and the Microsoft 365 Copilot release notes both state that the feature requires a Microsoft 365 Copilot licence. No separate meter or charge is named for it."
audiences: ["m365-admin","service-owner","change-adoption","end-user"]
tags: ["outlook","m365-copilot","room-booking","auditing","licensing","microsoft-365-apps"]
sources:
  - title: "Microsoft 365 Roadmap item 542185"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=542185"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Audit log activities"
    url: "https://learn.microsoft.com/purview/audit-log-activities"
    kind: "learn"
  - title: "Configure Automatic Room Rebooking with Copilot"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/calendaring/configure-copilot-room-rebook"
    kind: "learn"
  - title: "Which users hold the Microsoft 365 Copilot licence the feature requires (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold the Microsoft 365 Copilot licence the feature requires (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Whether Copilot features are available in Outlook and other Office apps on managed devices (Group Policy Management)"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    kind: "learn"
  - title: "Audit search for Copilot interactions in Outlook (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/audit-copilot"
    kind: "learn"
  - title: "Audit search for Copilot interactions in Outlook (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps"
    kind: "learn"
videos: []
related: ["outlook-new-copilot-entry-point-in-classic-outlook","outlook-new-scheduling-and-event-creation-experience","outlook-agents-for-m365-copilot-available-in-copilot-chat-in-classic-outlook-for-windows","licensing","auditing"]
controls:
  - governs: "Which users hold the Microsoft 365 Copilot licence the feature requires"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Needs at least License Administrator or User Administrator. Governs all Microsoft 365 Copilot features for the user, not scheduling alone."
  - governs: "Separate on/off switch for Copilot scheduling in classic Outlook"
    scope: "tenant"
    ui: null
    api: null
    note: "Not listed among the Copilot settings in the Microsoft 365 admin center at the time of writing (December 2026)."
  - governs: "Whether Copilot features are available in Outlook and other Office apps on managed devices"
    scope: "user"
    ui:
      surface: "Group Policy Management"
      path: "User Configuration > Policies > Administrative Templates > Microsoft Office 2016 > Privacy > Trust Center > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    api:
      kind: "other"
      call: "Registry value UserContentDisabled set to 2 (Disabled)"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    note: "Turning this off removes Copilot features from Excel, OneNote, Outlook, PowerPoint and Word, not only scheduling. Can also be set through Cloud Policy."
  - governs: "Audit search for Copilot interactions in Outlook"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Activities – operation names"
      docs: "https://learn.microsoft.com/purview/audit-copilot"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog -StartDate <date> -EndDate <date> -Operations CopilotInteraction"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps"
    note: "Records carry an AppHost value; OutlookSidepane denotes the classic Outlook Copilot pane."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-04-15T23:00:31"
changes:
  - date: "2026-12-07"
    note: "New briefing: Copilot chat scheduling in classic Outlook for Windows, with licence, connected-experiences and audit controls."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 42 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-07"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 42
  confirmed: 40
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "d15ac103d3b6a1ea79537d48311cd158"
---

## What's changing

Copilot chat in classic Outlook for Windows can now schedule meetings. The roadmap item states that users can schedule from chat or by selecting **Schedule with Copilot**, and that Copilot will find available times, book rooms, draft agendas and send invites within the chat experience.

The Microsoft 365 Copilot release notes describe the same feature: Copilot "finds available times, books rooms, drafts agendas, and sends invites automatically", while the steps they give end with the user reviewing and sending the invite. The two wordings differ on whether a person sends the invite or Copilot does; treat the review step as the documented flow until Microsoft says more. Microsoft Learn has no admin page for this feature, so what follows about its behaviour comes from the roadmap item and the release notes.

The feature is for users with a Microsoft 365 Copilot licence, and the release notes say it is rolling out in phases. The roadmap item lists it as **Launched**, with a preview date of January CY2026 and a target date of March CY2026, for the Current Channel, General Availability and Preview release phases, on Desktop, in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

This moves Copilot from writing text to taking calendar actions on a user's behalf: choosing a slot, reserving a room and issuing invitations. It reaches licensed users without an administrator doing anything, so the first that facilities teams or attendees may hear of it is a room booking or an invite drafted by Copilot. Expect questions about wrong times, wrong rooms and agendas that pull in content from email.

There is no switch for scheduling alone in the Copilot settings of the Microsoft 365 admin center, so governance comes down to who holds a Microsoft 365 Copilot licence, the Office privacy policy that turns off Copilot features in Outlook altogether, and the Copilot audit trail. For most tenants the right response is communication with users and room owners, not a block.

## Risk assessment

**Data exposure**
- Copilot drafts agendas and finds times inside the user's own Outlook session. Microsoft has not described which mailbox, calendar or file content it draws on for scheduling, so the exposure is that of Copilot in Outlook generally; the existing control is the connected-experiences policy (see the controls table).

**Security & identity**
- Microsoft's requirements page states that Copilot works with supported versions of classic Outlook and that mailbox-grounded experiences need an Exchange Online mailbox.

**Autonomy & actions**
- The roadmap says Copilot books rooms and sends invites; the release notes' steps end with the user reviewing and sending. Until Microsoft confirms which, assume an invite or room reservation can follow from a short prompt, and brief users to check attendees, time and room before sending.
- Microsoft's room rebooking page lists classic Outlook for Windows as not currently supported for Copilot room rebooking, so a declined room is not replaced automatically from this client.

**Change & support**
- Licensed users get a new entry point and new behaviour without admin action. Expect help-desk questions about the **Schedule with Copilot** option and about rooms or times Copilot chose.

## Cost and licensing

**Licence.** The roadmap item states the feature is available to users with a Microsoft 365 Copilot licence, and the [Microsoft 365 Copilot release notes](https://learn.microsoft.com/microsoft-365/copilot/release-notes) state that it requires that licence. Licences are assigned in the Microsoft 365 admin center or with Microsoft Graph PowerShell (first row of the controls table).

**Meter.** Neither source names a meter or a per-use charge for this feature.

**Indirect costs.** Admin time to brief users and room owners, and help-desk time while users learn the new flow.

## Scope

- **Users:** those with a Microsoft 365 Copilot licence using classic Outlook for Windows.
- **Mailbox:** Microsoft's requirements page says mailbox-grounded Copilot experiences need an Exchange Online mailbox.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap lists it.
- **Platform:** Desktop (classic Outlook for Windows).
- **Rollout:** Launched; release phases Current Channel, General Availability and Preview. The release notes say it rolls out in phases.
- **Roles:** assigning licences needs at least the License Administrator or User Administrator role.

## Governance guidance

### Before rollout
- Confirm which users hold a Microsoft 365 Copilot licence (Microsoft 365 admin center > Billing > Licenses), since that licence is what makes the feature available.
- Decide whether any group should not have Copilot in Outlook at all, and if so plan the **Allow the use of connected experiences in Office that analyze content** policy for them, knowing it removes Copilot from Word, Excel, PowerPoint and OneNote as well.
- Tell room and facilities owners that Copilot can now book rooms from classic Outlook, so they can expect bookings made this way.

### At rollout
- Brief licensed users on **Schedule with Copilot**: check attendees, time, room and agenda before an invite goes out.
- Brief the help desk that room rebooking by Copilot is not supported in classic Outlook for Windows, so declined rooms need a manual replacement.

### After rollout
- Search the audit log in the Microsoft Purview portal for **CopilotInteraction** records with the **OutlookSidepane** app host to see Copilot use in classic Outlook.
- Review help-desk tickets about wrong rooms or times, and adjust user guidance.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users hold the Microsoft 365 Copilot licence the feature requires</strong><br><small>User</small><br><small class="controls__note">Needs at least License Administrator or User Administrator. Governs all Microsoft 365 Copilot features for the user, not scheduling alone.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate on/off switch for Copilot scheduling in classic Outlook</strong><br><small>Tenant</small><br><small class="controls__note">Not listed among the Copilot settings in the Microsoft 365 admin center at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot features are available in Outlook and other Office apps on managed devices</strong><br><small>User</small><br><small class="controls__note">Turning this off removes Copilot features from Excel, OneNote, Outlook, PowerPoint and Word, not only scheduling. Can also be set through Cloud Policy.</small></td><td data-label="Admin UI"><strong>Group Policy Management</strong><br>User Configuration › Policies › Administrative Templates › Microsoft Office 2016 › Privacy › Trust Center › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value UserContentDisabled set to 2 (Disabled)</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Audit search for Copilot interactions in Outlook</strong><br><small>Tenant</small><br><small class="controls__note">Records carry an AppHost value; OutlookSidepane denotes the classic Outlook Copilot pane.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Activities – operation names <a href="https://learn.microsoft.com/purview/audit-copilot" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog -StartDate &lt;date&gt; -EndDate &lt;date&gt; -Operations CopilotInteraction</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns Copilot scheduling on or off separately from Copilot in Outlook at the time of writing (December 2026); the Copilot settings page in the Microsoft 365 admin center lists no such setting. The connected-experiences policy is the documented way to remove Copilot features from Outlook on managed devices, but it also removes them from Word, Excel, PowerPoint and OneNote and turns off other connected experiences that analyse content. Assigning licences needs at least the License Administrator or User Administrator role. Copilot audit records show the app host (**OutlookSidepane** for the classic Outlook Copilot pane); Microsoft has not documented whether scheduling actions such as a room booking appear as their own entries.

## Open questions

- Does Copilot send invites itself, or does the user always review and send them? The roadmap and the release notes word this differently; watch the release notes and Message center.
- What calendar and directory data does Copilot read to find free times and suitable rooms, and do room booking policies apply to Copilot-made reservations as they do to manual ones?
- Will Microsoft add a scheduling-specific switch to **Copilot** > **Settings** in the Microsoft 365 admin center?
- Will Copilot room rebooking, which Microsoft lists as unsupported in classic Outlook for Windows, come to this client?

<!-- rationale
risk: Medium. Copilot acts on the user's calendar, booking rooms and sending invites, and Microsoft documents no setting that governs scheduling on its own; only licence assignment and the broad Copilot and connected-experience controls apply.
cost: Low. Microsoft names the Microsoft 365 Copilot licence as the requirement and no meter; for tenants that already hold that licence the cost is admin time and user communication.
impact: Medium. Users with a Microsoft 365 Copilot licence who work in classic Outlook for Windows notice it, along with meeting attendees and whoever looks after meeting rooms.
-->

<!-- verifier-findings (2026-12-07, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] front matter: defaultState; Why it matters; Risk assessment: Change & support / default: Scheduling is on by default and reaches licensed users without administrator action. | Found: Searched: classic Outlook scheduling Copilot enabled by default automatically no admin action; "542185" "default". Read roadmap record, release notes, Copilot requirements, configure-copilot-admin-center and privacy controls; none states this feature's default or no-admin-action rollout. | Fix: Set defaultState to "unknown". Replace the no-admin-action assertions in Why it matters and Change & support with "Microsoft has not stated whether scheduling is enabled by default; the release notes describe phased availability for users with a Microsoft 365 Copilot licence."
- [contradicted, blocker] Risk assessment: Autonomy & actions; Governance guidance: At rollout / behaviour: A declined room booked through this feature is not replaced automatically and needs manual replacement. | Found: Rebook declined rooms is enabled by default. If the original room was added from a supported client or through Copilot scheduling, Copilot will automatically try to book another room if that room declines the invitation. | Fix: Remove "so a declined room is not replaced automatically from this client" and "so declined rooms need a manual replacement". Retain the documented classic-client support limitation, and add: "The same page also says rooms added through Copilot scheduling trigger automatic rebooking; it does not resolve how that statement interacts with the classic-client limitation." | Source: https://learn.microsoft.com/microsoft-365-apps/outlook/calendaring/configure-copilot-room-rebook
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model; licensing.notes; Cost and licensing; rationale: cost / licensing: The scheduling capability is included with the Microsoft 365 Copilot licence rather than requiring a separate scheduling licence. | Found: Everyday AI experiences, such as chat and Copilot in Microsoft 365 apps, are included with your Microsoft 365 Copilot license. | Fix: Add https://learn.microsoft.com/microsoft-365/commerce/usage-based-billing-faq-microsoft-365-copilot-business?view=o365-worldwide to sources and cite its inclusion statement in Cost and licensing; the cited release notes establish the licence requirement, not explicitly inclusion. | Source: https://learn.microsoft.com/microsoft-365/commerce/usage-based-billing-faq-microsoft-365-copilot-business?view=o365-worldwide
- [supported, minor] controls[3].ui; Governance controls table; Governance guidance: After rollout / admin-path: Copilot interactions can be searched in Microsoft Purview portal at Audit > Activities – operation names. | Found: Access Copilot audit logs by using the Microsoft Purview portal and selecting Audit. To search for specific Copilot or AI application scenarios, use the Activities – operation names field | Fix: The cited page supports the printed route, but https://learn.microsoft.com/copilot/manage/copilot-admin-reports#microsoft-purview-audit-logs gives Solutions > Audit and the Search section. Cite that page as well and expand the route to "Solutions > Audit > Search > Activities – operation names". | Source: https://learn.microsoft.com/purview/audit-copilot
-->
