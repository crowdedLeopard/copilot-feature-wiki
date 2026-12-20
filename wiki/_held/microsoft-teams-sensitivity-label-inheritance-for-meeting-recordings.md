---
title: "Microsoft Teams: meeting recordings inherit the meeting's sensitivity label"
slug: "microsoft-teams-sensitivity-label-inheritance-for-meeting-recordings"
roadmapId: 557178
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "With a label policy setting selected, a labelled Teams meeting stamps its label on the MP4 recording and transcript. Launched; Learn still marks the setting preview. Admins decide whether to configure it and enable MP4 label support."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac"]
targetDate: "June CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "mixed"
  notes: "The Microsoft Purview service description lists Manual Sensitivity Labeling for Teams online meetings under Microsoft 365 E5/A5/G5 + Teams Premium and the other suites it names. A licence statement specific to recording inheritance is not yet published."
audiences: ["compliance","security","m365-admin"]
tags: ["sensitivity-labels","purview","teams","information-protection","teams-premium","encryption","meeting-transcripts","sharepoint","onedrive"]
sources:
  - title: "Microsoft 365 Roadmap 557178"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=557178"
    kind: "roadmap"
  - title: "Use sensitivity labels to protect calendar items, Teams meetings, and chat"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-meetings"
    kind: "learn"
  - title: "Create and configure sensitivity labels and their policies"
    url: "https://learn.microsoft.com/purview/create-sensitivity-labels"
    kind: "learn"
  - title: "Enable sensitivity labels for files in SharePoint and OneDrive"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files"
    kind: "learn"
  - title: "Set-LabelPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-labelpolicy"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Microsoft Teams Premium licensing"
    url: "https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/licensing-enhance-teams"
    kind: "learn"
  - title: "Get started with sensitivity labels"
    url: "https://learn.microsoft.com/purview/get-started-with-sensitivity-labels"
    kind: "learn"
  - title: "Whether a Teams meeting's sensitivity label is applied to its recordings and transcripts (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-meetings#configure-a-corresponding-sensitivity-label-publishing-policy"
    kind: "learn"
videos: []
related: ["microsoft-purview-information-protection-sensitivity-label-inheritance-for-teams-me-558686","sensitivity-labels","microsoft-purview-information-protection-sensitivity-label-inheritance-for-teams-meeting-a","teams-premium","meeting-transcripts"]
controls:
  - governs: "Whether a Teams meeting's sensitivity label is applied to its recordings and transcripts"
    scope: "user"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Information Protection > Publishing policies > Publish label > Apply meeting label to artifacts"
      docs: "https://learn.microsoft.com/purview/sensitivity-labels-meetings#configure-a-corresponding-sensitivity-label-publishing-policy"
    api: null
    note: "Preview on Learn. Applies to the users and groups the label policy is published to. MP4 files are labelled only with the next row set."
  - governs: "Whether MP4 recordings and transcripts in SharePoint and OneDrive can carry a sensitivity label"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOTenant -EnableSensitivityLabelForVideoFiles $true"
      docs: "https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files"
    note: "Run per geo-location in Multi-Geo tenants. The same setting controls Clipchamp project labels."
confidence: "medium"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2026-06-16T23:00:10"
changes:
  - date: "2026-11-30"
    note: "New briefing for roadmap item 557178: Teams meeting recordings inheriting the meeting's sensitivity label."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 57 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected the label policy propagation time to 24 hours, or 24 to 48 hours for group or replication changes; removed two checklist items that named controls not in the table."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 54 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected the default-state wording: Microsoft has not stated whether the setting is selected on arrival, so check both settings rather than assuming recordings stay unlabelled."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 65 statements not yet confirmed"
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 53 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 58 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 3
verification:
  status: "held"
  date: "2026-12-20"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 58
  confirmed: 57
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "45a2150a30a341d5e1e9bdb81e537721"
---

## What's changing

A Teams meeting that carries a sensitivity label can pass that label to its MP4 recording automatically, so the recording gets the same access rules as the meeting without anyone labelling it by hand.

Microsoft Learn documents this as a label policy setting in the Microsoft Purview portal, **Apply meeting label to artifacts**. For Teams meetings it applies the meeting's label to recordings and their transcripts (.mp4 files), and to meeting notes (.loop files), at the time the file is saved to SharePoint or OneDrive. If the meeting label changes later, the inherited label does not change. For MP4 files the setting needs sensitivity label support for MP4 turned on in SharePoint and OneDrive; without it, recordings are not labelled even when the option is selected.

The roadmap item states that, when label inheritance is enabled in label policies, Copilot or agent responses based on transcripts respect the meeting's sensitivity as well; that part is the roadmap's description.

The roadmap record lists this item as Launched, release phase General Availability, target June CY2026, for Worldwide (Standard Multi-Tenant) on Android, Desktop, iOS and Mac. Microsoft Learn still marks the setting as in preview at the time of writing (November 2026). The same capability from the Purview side is covered in [its own briefing](/features/microsoft-purview-information-protection-sensitivity-label-inheritance-for-teams-me-558686/), and US Government clouds in [another](/features/microsoft-purview-information-protection-sensitivity-label-inheritance-for-teams-meeting-a/).

## Why it matters

Recordings and transcripts often hold more than the invite or the chat. Inheritance closes that gap for organisations that already label Teams meetings, and it does so at save time, so the label a meeting had when the recording was saved is the one the file keeps.

Microsoft has not stated whether the setting is selected on arrival. Check the label policy option and the tenant's MP4 support setting before assuming whether recordings will inherit a label. The visible side effect, once it is on, is download: a recording whose label applies encryption can be played but not downloaded, which changes how people pass recordings on.

## Risk assessment

**Data exposure**
- The label is copied when the recording is saved. If an organiser raises the meeting's label afterwards, the recording keeps the old one, so recordings of reclassified meetings need relabelling by hand.
- Without MP4 support (`EnableSensitivityLabelForVideoFiles`), recordings are not labelled even with the policy option selected (second row of the controls table).
- A recording downloaded under a label without encryption does not keep the labelling information, so the label stops travelling with the file once it leaves SharePoint or OneDrive.

**Security & identity**
- Recordings respect the access permissions and usage rights of the label's encryption. Labels that encrypt MP4 files must use **Assign permissions now**, not user-defined permissions, so meeting labels using **Let users assign permissions** need review before they are relied on here.
- Labels that apply S/MIME protection or Double Key Encryption (DKE) cannot be used to protect Teams meetings, so they will not reach recordings by this route either.

**Autonomy & actions**
- The label is applied when the recording is saved to SharePoint or OneDrive. Users with the right permissions can relabel the file from its **Details** pane in SharePoint or OneDrive; the meeting owner always has that permission for an encrypting label.

**Change & support**
- Expect helpdesk calls about recordings that play but cannot be downloaded, and requests to relabel recordings so they can be shared outside the meeting.

## Cost and licensing

The Microsoft Purview service description lists **Manual Sensitivity Labeling for Teams online meetings** as included with Microsoft 365 E5/A5/G5 + Teams Premium, Microsoft Purview Suite/EDU/GOV/FLW + Teams Premium, Microsoft Defender + Purview Suite FLW + Teams Premium, Microsoft 365 E5/A5/F5/G5 Information Protection and Governance, and Office 365 E5/A5 + Teams Premium. The Teams Premium licensing page says assigning Purview sensitivity labels for meetings is only available to Teams Premium users with a Microsoft 365 E5, E5 Compliance, F5 Compliance, or F5 Security + Compliance subscription. The Learn page on labelling meetings adds that some of its options cannot be configured if no Teams Premium licence is found for the tenant.

A licence statement specific to **Apply meeting label to artifacts** is not yet published, and no meter is documented for it. Indirect costs are admin time to configure the label policy and MP4 support, and support time while users adjust to recordings they cannot download.

## Scope

- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Platforms:** Android, Desktop, iOS and Mac, per the record.
- **Users:** those a label policy with the setting is published to; Learn asks for the label to be published to meeting organisers and participants.
- **Labels:** the label's scopes must include **Files & other data assets**, **Emails** and **Meetings**.
- **Files:** recordings and their transcripts (.mp4) saved to SharePoint or OneDrive. MP4 support is set per geo-location in Microsoft 365 Multi-Geo tenants.
- **Roles:** creating and configuring labels and label policies needs a Purview role group such as **Information Protection Admins**, or the **Sensitivity Label Administrator** role.
- **Status:** Launched on the roadmap; preview on Learn.

## Governance guidance

### Before rollout
- Check the tenant's MP4 setting with `Get-SPOTenant | Select-Object EnableSensitivityLabelForVideoFiles`, and note that the same setting changes Clipchamp project labelling.
- Decide which label policies, and so which organisers and participants, should get **Apply meeting label to artifacts**.
- Brief the helpdesk that encrypted recordings play in SharePoint, Teams and Clipchamp but cannot be downloaded.

### At rollout
- Run `Set-SPOTenant -EnableSensitivityLabelForVideoFiles $true`, once per geo-location in Multi-Geo tenants.
- Select **Apply meeting label to artifacts** in the chosen label policy in the Microsoft Purview portal.
- Allow 24 hours for label policy changes to propagate before testing; changes involving new groups, group membership or network replication can take 24–48 hours.

### After rollout
- Open a few recordings of labelled meetings and confirm the label in the file's **Details** pane.
- Track requests to relabel recordings so they can be downloaded; frequent requests suggest an encrypting meeting label is too strict for recorded meetings.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a Teams meeting's sensitivity label is applied to its recordings and transcripts</strong><br><small>User</small><br><small class="controls__note">Preview on Learn. Applies to the users and groups the label policy is published to. MP4 files are labelled only with the next row set.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information Protection › Publishing policies › Publish label › Apply meeting label to artifacts <a href="https://learn.microsoft.com/purview/sensitivity-labels-meetings#configure-a-corresponding-sensitivity-label-publishing-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether MP4 recordings and transcripts in SharePoint and OneDrive can carry a sensitivity label</strong><br><small>Tenant</small><br><small class="controls__note">Run per geo-location in Multi-Geo tenants. The same setting controls Clipchamp project labels.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -EnableSensitivityLabelForVideoFiles $true</code> <a href="https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The two rows work together: the label policy option decides whether recordings inherit the label, and the SharePoint Online tenant setting decides whether MP4 files can carry a label at all. Selecting the first without the second leaves recordings unlabelled. Configuring label policies needs a Purview role group such as Information Protection Admins or the Sensitivity Label Administrator role; the Set-LabelPolicy reference documents advanced settings for meeting default and mandatory labels but none for meeting artifacts at the time of writing (November 2026). The MP4 setting is tenant-wide, or per geo-location in Multi-Geo, and also governs Clipchamp projects.

## Open questions

- When will Microsoft Learn drop the preview marking on **Apply meeting label to artifacts**, given the roadmap lists the item as Launched and General Availability? Watch the Learn page on labelling meetings.
- Which licence must the organiser, or each attendee, hold for a recording to inherit the label? Watch the Purview service description.
- How do Copilot and agents treat a recording's inherited label when answering from its transcript, as the roadmap describes? Watch Message center and the Learn page.
- Will a Security & Compliance PowerShell or Graph setting for meeting artifact inheritance be documented, for tenants that script label policies? Watch the Set-LabelPolicy reference.

<!-- rationale
risk: Medium. Inheritance changes who can open and download recordings of labelled meetings, and it only works once two settings are configured: the label policy option and MP4 label support in SharePoint and OneDrive.
cost: Low. No meter is documented; the cost is admin time. Labels for Teams online meetings are listed under Microsoft 365 E5-class suites plus Teams Premium, and no licence specific to recording inheritance is published.
impact: Medium. Noticed by organisers and attendees of labelled meetings that are recorded: recordings with an encrypting label play in the browser but cannot be downloaded.
-->

<!-- verifier-findings (2026-12-20, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[1].ui; Governance controls table / absence: An admin UI for enabling sensitivity label support for MP4 recordings is not yet documented. | Found: Option 1: Microsoft Purview portal ... Sign in to the Microsoft Purview portal. ... Go to Settings > Information Protection > MP4 video file support. ... Enable MP4 video file support. | Fix: Set controls[1].ui to surface 'Microsoft Purview portal', path 'Settings > Information Protection > MP4 video file support', docs 'https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files', and replace the rendered row's UI absence with that route. Retain the PowerShell side. Add to the existing note: 'The portal can enable MP4 support; disabling it requires SharePoint Online PowerShell.' | Source: https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] summary; What's changing; Scope; controls[0].note; Open questions / availability: Learn marks Apply meeting label to artifacts as preview despite the roadmap's Launched status. | Found: In preview: Rolling out, a new label policy setting for meetings, Apply meeting label to artifacts, automatically applies the meeting's sensitivity label to recordings and their transcripts | Fix: Replace the current-preview assertions with 'The roadmap lists the item as Launched. Learn's May 2026 release notes described the setting as preview, but the current meeting-label documentation no longer marks it preview.' Cite https://learn.microsoft.com/purview/whats-new#may-2026 alongside the existing meeting-label source. Remove 'Preview on Learn' from controls[0].note and replace the preview open question with this dated distinction. | Source: https://learn.microsoft.com/purview/whats-new#may-2026
- [supported, minor] controls[0].ui; Governance controls table; Governance guidance / admin-path: The Purview route to the policy option is Solutions > Information Protection > Publishing policies > Publish label > Apply meeting label to artifacts. | Found: Solutions > Information Protection > Publishing policies. ... select Publish label to start the Create policy configuration. ... To edit an existing label policy, select it, and then select the Edit Policy button from the flyout pane | Fix: For the checklist's chosen existing policy, replace the front-matter and rendered path with 'Solutions > Information Protection > Publishing policies > policy > Edit Policy > Apply meeting label to artifacts'. The already cited https://learn.microsoft.com/purview/create-sensitivity-labels supplies the entry route; retain the meeting-label docs link for the option. Publish label instead creates a policy and leaves out label and publication-target selections. | Source: https://learn.microsoft.com/purview/create-sensitivity-labels
-->
