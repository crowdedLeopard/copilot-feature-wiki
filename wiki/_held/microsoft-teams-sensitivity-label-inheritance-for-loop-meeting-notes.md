---
title: "Microsoft Teams: Loop meeting notes inherit the meeting's sensitivity label"
slug: "microsoft-teams-sensitivity-label-inheritance-for-loop-meeting-notes"
roadmapId: 555857
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "When an admin selects the label policy setting, Loop meeting notes from a labelled Teams meeting take the meeting's sensitivity label. Nothing changes until a compliance admin configures it; check Loop label limits first."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac"]
targetDate: "June CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "mixed"
  notes: "The Purview service description lists Manual Sensitivity Labeling for Teams online meetings as included with Microsoft 365 E5/A5/G5 and the other listed suites plus Teams Premium. A licence statement specific to Apply meeting label to artifacts is not yet published."
audiences: ["compliance","security","m365-admin"]
tags: ["teams","sensitivity-labels","microsoft-loop","purview","information-protection","teams-premium","encryption","onedrive"]
sources:
  - title: "Use sensitivity labels to protect calendar items, Teams meetings, and chat"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-meetings"
    kind: "learn"
  - title: "Use sensitivity labels with Microsoft Loop"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-loop"
    kind: "learn"
  - title: "Create and configure sensitivity labels and their policies"
    url: "https://learn.microsoft.com/purview/create-sensitivity-labels"
    kind: "learn"
  - title: "Enable sensitivity labels for files in SharePoint and OneDrive"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Microsoft 365 Roadmap 555857"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=555857"
    kind: "roadmap"
  - title: "Whether a label policy applies the meeting's label to Loop meeting notes, recordings and transcripts (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-meetings#configure-a-corresponding-sensitivity-label-publishing-policy"
    kind: "learn"
videos: []
related: ["microsoft-purview-information-protection-sensitivity-label-inheritance-for-teams-me-558686","sensitivity-labels","microsoft-teams-loop-meeting-notes-stored-in-the-meeting-organizer-s-onedrive","teams-premium"]
controls:
  - governs: "Whether a label policy applies the meeting's label to Loop meeting notes, recordings and transcripts"
    scope: "user"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Information Protection > Publishing policies > Publish label > Apply meeting label to artifacts"
      docs: "https://learn.microsoft.com/purview/sensitivity-labels-meetings#configure-a-corresponding-sensitivity-label-publishing-policy"
    api: null
    note: "Preview on Learn. Applies to the users and groups the label policy is published to; edit an existing policy with Edit Policy."
  - governs: "Whether sensitivity labels can be applied to files in SharePoint and OneDrive, including Loop components and pages"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Information Protection > Sensitivity labels > Turn on now"
      docs: "https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files"
    api:
      kind: "powershell"
      call: "Set-SPOTenant -EnableAIPIntegration $true"
      docs: "https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files"
    note: "Prerequisite for Loop labels. Portal needs a global administrator; Multi-Geo tenants must use PowerShell in each geo-location."
confidence: "medium"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2026-06-16T23:00:10"
changes:
  - date: "2026-11-30"
    note: "New briefing for roadmap item 555857: Loop meeting notes inherit the meeting's sensitivity label through the Apply meeting label to artifacts policy setting."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 52 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 52
  confirmed: 48
  unconfirmed: 3
  contradicted: 1
  attempts: 1
  hash: "a502a5f8bbe388916b08d900af432442"
---

## What's changing

Loop meeting notes created for a Teams meeting can now take the meeting's sensitivity label automatically, so the notes carry the same encryption and access rules as the meeting itself.

The roadmap item states that this happens when admins enable label inheritance in the sensitivity label policy: any labelled meeting then applies the same label to its Loop meeting notes, and Copilot and agent responses based on those notes reflect the meeting's sensitivity. Microsoft Learn documents the control as the label policy setting **Apply meeting label to artifacts**. For Teams meetings it applies the meeting's label to recordings and their transcripts (.mp4 files) and to meeting notes (.loop files) at the time the artifact is saved to SharePoint or OneDrive. If the meeting label changes later, the label on the notes does not change with it.

This item is the Teams client side of the change, for Android, Desktop, iOS and Mac. The roadmap record lists it as Launched, General Availability, with a target of June CY2026, for Worldwide (Standard Multi-Tenant). Microsoft Learn still marks the **Apply meeting label to artifacts** setting as in preview at the time of writing (November 2026). The policy setting itself is covered in the [Purview briefing on meeting artifact inheritance](/features/microsoft-purview-information-protection-sensitivity-label-inheritance-for-teams-me-558686/).

## Why it matters

Meeting notes often hold decisions, names and follow-up actions that are more sensitive than the invite. Without inheritance, the notes of a confidential meeting do not take its label, so they rely on whoever writes them to label them by hand. With the setting selected, the notes pick up the meeting's encryption, so Microsoft 365 Copilot summarises them only for users who hold the EXTRACT usage right, as Learn documents for encrypted Loop components and pages.

The roadmap item ties the behaviour to an admin enabling it in the label policy, so nothing changes in a tenant until a compliance administrator selects the setting. The work is in checking that your meeting labels are ones Loop can carry: Loop does not support labels that use user-defined permissions, an expiry other than Never or Double Key Encryption.

## Risk assessment

**Data exposure**
- The label is applied when the notes are saved; if an organiser raises the meeting label afterwards, the notes keep the earlier one. Check notes from meetings whose label is changed after the meeting starts.
- Loop labels need sensitivity labels enabled for SharePoint and OneDrive (second row of the controls table). Confirm that is on before relying on inheritance.

**Security & identity**
- Learn's Loop page lists labels configured with **Let users assign permissions**, **User access to content expires** set to anything other than **Never**, or **Double Key Encryption** as not supported for Loop components and pages. Microsoft has not documented what inheritance does when a meeting carries such a label.
- Encrypted Loop content is summarised by Microsoft 365 Copilot only for users granted the EXTRACT usage right, so label permissions decide who gets Copilot answers from the notes.

**Autonomy & actions**
- No change: the setting copies an existing label onto a file at save time and takes no other action.

**Change & support**
- Learn says Microsoft Planner and Microsoft To Do stop synchronising a Loop component or page that a label encrypts. Expect questions if follow-up tasks in encrypted meeting notes stop appearing in Planner or To Do.

## Cost and licensing

Labelling Teams online meetings is the licence that matters, because only a labelled meeting has a label to pass on. The [Microsoft Purview service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description) lists **Manual Sensitivity Labeling for Teams online meetings** as included with Microsoft 365 E5/A5/G5 + Teams Premium, Microsoft Purview Suite/EDU/GOV/FLW + Teams Premium and the other combinations it lists with Teams Premium. The [meetings labelling page](https://learn.microsoft.com/purview/sensitivity-labels-meetings) adds that some of its options can't be configured if no Teams Premium licence is found for the tenant.

A licence statement specific to **Apply meeting label to artifacts** is not yet published, and no meter is documented for it. The indirect cost is admin time to review meeting labels against Loop's label limits and to explain encrypted notes to users.

## Scope

- **Clouds:** Worldwide (Standard Multi-Tenant), per the roadmap record.
- **Platforms:** Android, Desktop, iOS and Mac, per the record. Learn lists minimum Teams client versions for labelled meetings (Windows 1.5.00.32158+, macOS 1.5.00.32154+, iOS 5.23.0+, Android 1416/1.0.0.2023235001+).
- **Users:** the users the label policy is published to; Learn says the label must be published to meeting organisers and participants.
- **Labels:** the label's scopes must include **Files & other data assets**, **Emails** and **Meetings**.
- **Prerequisite:** sensitivity labels enabled for SharePoint and OneDrive, which also enables labels for Loop components and pages.
- **Status:** Launched on the roadmap; the setting is marked preview on Learn.

## Governance guidance

### Before rollout
- List the meeting labels in use and flag any that use **Let users assign permissions**, an expiry other than **Never** or Double Key Encryption, since Loop does not support them.
- Confirm sensitivity labels are enabled for SharePoint and OneDrive (Microsoft Purview portal or `Set-SPOTenant -EnableAIPIntegration $true`), in every geo-location for Multi-Geo tenants.
- Decide with meeting owners whether encrypted notes are acceptable where follow-up tasks are synced to Planner or To Do.

### At rollout
- Select **Apply meeting label to artifacts** in the label policy published to meeting organisers and participants, starting with a pilot group.
- Tell pilot users that notes now carry the meeting's label and that changing the meeting label later does not relabel existing notes.

### After rollout
- Check the audit events **Applied sensitivity label to file** and **Changed sensitivity label applied to file** for .loop files from labelled meetings.
- Test that Microsoft 365 Copilot answers from encrypted meeting notes only for users who hold the EXTRACT usage right.
- Review the setting when Learn removes the preview label, in case its behaviour or licensing changes.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a label policy applies the meeting's label to Loop meeting notes, recordings and transcripts</strong><br><small>User</small><br><small class="controls__note">Preview on Learn. Applies to the users and groups the label policy is published to; edit an existing policy with Edit Policy.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information Protection › Publishing policies › Publish label › Apply meeting label to artifacts <a href="https://learn.microsoft.com/purview/sensitivity-labels-meetings#configure-a-corresponding-sensitivity-label-publishing-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether sensitivity labels can be applied to files in SharePoint and OneDrive, including Loop components and pages</strong><br><small>Tenant</small><br><small class="controls__note">Prerequisite for Loop labels. Portal needs a global administrator; Multi-Geo tenants must use PowerShell in each geo-location.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information Protection › Sensitivity labels › Turn on now <a href="https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -EnableAIPIntegration $true</code> <a href="https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The first row is the control for this feature; the second is a tenant prerequisite without which Loop files cannot be labelled at all. The same policy setting also governs recordings and transcripts; Learn says .mp4 files are not labelled unless MP4 support is enabled. Turning on labels for SharePoint and OneDrive from the portal needs a global administrator; the PowerShell route needs SharePoint admin privileges. Microsoft Learn documents no Security & Compliance PowerShell setting for **Apply meeting label to artifacts** at the time of writing (November 2026).

## Open questions

- What happens to Loop meeting notes when the meeting's label uses user-defined permissions or an expiry, which Loop does not support? Watch the Learn page on sensitivity labels for meetings.
- Will **Apply meeting label to artifacts** get a `Set-LabelPolicy` advanced setting for scripting? Watch the Set-LabelPolicy reference.
- Does the setting need its own licence beyond meeting labelling with Teams Premium when it leaves preview? Watch the Purview service description.
- Do follow-up tasks in encrypted meeting notes stop syncing to Planner and To Do, as Learn describes for encrypted Loop components? Watch the Loop labelling page and Message center.

<!-- rationale
risk: Low. The roadmap item says inheritance applies when admins enable it in the sensitivity label policy, and its effect is to add the meeting's protection to notes that would otherwise carry none from the meeting.
cost: Low. It works only for meetings that already carry a label, which the Purview service description ties to Microsoft 365 E5-level suites plus Teams Premium; no separate licence or meter for this setting is published.
impact: Low. Only participants in labelled meetings, in tenants where an admin selects the setting, see labelled meeting notes; everyone else sees no change.
-->

<!-- verifier-findings (2026-11-30, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters / behaviour: Without meeting-label inheritance, meeting notes rely on their writer to label them by hand. | Found: Mandatory labeling and a default document label are supported as settings from a label publishing policy. | Fix: Replace 'Without inheritance, the notes of a confidential meeting do not take its label, so they rely on whoever writes them to label them by hand.' with 'Meeting-label inheritance applies the meeting label to notes when they are saved.' The current sentence wrongly excludes Loop's documented default document label. | Source: https://learn.microsoft.com/purview/sensitivity-labels-loop
- [unsupported, major] What's changing / behaviour: This roadmap item is specifically the Teams client side of the change. | Found: Searched: "Loop meeting notes" "sensitivity" "inheritance" Teams client; read the roadmap record and sensitivity-labels-meetings. They identify Teams and list platforms, but do not describe a client-side/server-side implementation split. | Fix: Replace 'This item is the Teams client side of the change, for Android, Desktop, iOS and Mac.' with 'The Teams roadmap item lists Android, Desktop, iOS and Mac.'
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The setting takes no other action beyond copying an existing label onto a file at save time. | Found: Searched: "Apply meeting label to artifacts" actions save label; opened sensitivity-labels-meetings and read the search results. Microsoft describes applying labels at save time, not an exhaustive guarantee that the setting takes no other action. | Fix: Replace 'No change: the setting copies an existing label onto a file at save time and takes no other action.' with 'The setting applies the meeting label to meeting artifacts when they are saved to SharePoint or OneDrive.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls / admin-path: The control is in Microsoft Purview portal > Solutions > Information Protection > Publishing policies > Publish label > Apply meeting label to artifacts. | Found: Sign in to the Microsoft Purview portal > Solutions > Information Protection > Publishing policies. On the Label policies page, select Publish label to start the Create policy configuration. | Fix: The missing navigation words are documented on the already-cited create-sensitivity-labels page. Expand the path to 'Solutions > Information Protection > Publishing policies > Publish label > Choose sensitivity labels to publish > label > Apply meeting label to artifacts'; retain the meetings documentation link for the setting. | Source: https://learn.microsoft.com/purview/create-sensitivity-labels
- [supported, minor] controls[0].api; Governance controls; Open questions / absence: No specific Security & Compliance PowerShell setting for Apply meeting label to artifacts is documented. | Found: Searched: "Apply meeting label to artifacts" "Set-LabelPolicy" AdvancedSettings; opened Set-LabelPolicy, searched artifacts/inherit/meeting, and read create-sensitivity-labels. No deciding parameter or advanced-setting key was found. | Fix: Qualify the prose: 'The create-sensitivity-labels page says all portal settings can be scripted, but the Set-LabelPolicy reference does not name a parameter or advanced-setting key for Apply meeting label to artifacts at the time of writing (November 2026).' Keep controls[0].api null.
- [unsupported, minor] rationale: impact / behaviour: Only meeting participants see labelled meeting notes; everyone else sees no change. | Found: Searched: "Loop meeting notes" sensitivity label access nonparticipants sharing; opened sensitivity-labels-meetings and sensitivity-labels-loop, and read Loop permissions search results. No source limits visibility of labelled notes exclusively to participants. | Fix: Replace the impact rationale with 'Low. The change is admin-opt-in and affects Loop notes from labelled meetings in the policy's scope.' Retain the low impact rating; remove the unsupported participant-only guarantee.
- [supported, minor] summary; Why it matters / role: A compliance administrator can configure the label policy. | Found: Another option is to add users to the Compliance Data Administrator, Compliance Administrator, or Security Administrator role group. These permissions are required only to create and configure sensitivity labels and their label policies. | Fix: Add https://learn.microsoft.com/purview/get-started-with-sensitivity-labels#permissions-required-to-create-and-manage-sensitivity-labels to sources for the compliance administrator role claim. | Source: https://learn.microsoft.com/purview/get-started-with-sensitivity-labels#permissions-required-to-create-and-manage-sensitivity-labels
-->
