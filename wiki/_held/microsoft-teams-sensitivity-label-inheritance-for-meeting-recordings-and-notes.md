---
title: "Microsoft Teams: meeting recordings and Loop notes inherit the meeting's sensitivity label"
slug: "microsoft-teams-sensitivity-label-inheritance-for-meeting-recordings-and-notes"
roadmapId: 582254
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "With a label policy setting selected, a labelled Teams meeting stamps its label on the MP4 recording and Loop note. Targeted for January CY2027 including GCC, GCC High and DoD. Nothing changes until an admin enables it."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["GCC","GCC High","DoD"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "January CY2027"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "mixed"
  notes: "The Microsoft Purview service description lists Manual Sensitivity Labeling for Teams online meetings under Microsoft 365 E5/A5/G5 (and the other suites it names) plus Teams Premium. A licence statement specific to artifact inheritance is not yet published."
audiences: ["compliance","security","m365-admin"]
tags: ["sensitivity-labels","information-protection","purview","teams","microsoft-loop","encryption","teams-premium","meeting-transcripts","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 582254"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582254"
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
  - title: "Use sensitivity labels with Microsoft Loop"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-loop"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Set-LabelPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-labelpolicy"
    kind: "learn"
  - title: "Whether a label policy applies the meeting's sensitivity label to recordings, transcripts and Loop meeting notes (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-meetings#configure-a-corresponding-sensitivity-label-publishing-policy"
    kind: "learn"
videos: []
related: ["microsoft-teams-sensitivity-label-inheritance-for-meeting-recordings","microsoft-teams-sensitivity-label-inheritance-for-loop-meeting-notes","microsoft-purview-information-protection-sensitivity-label-inheritance-for-teams-meeting-a","sensitivity-labels","teams-premium"]
controls:
  - governs: "Whether a label policy applies the meeting's sensitivity label to recordings, transcripts and Loop meeting notes"
    scope: "user"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Information Protection > Publishing policies > Label policies > Publish label > Apply meeting label to artifacts"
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
    note: "Prerequisite for labels on Loop content. Portal route needs a global administrator; Multi-Geo tenants must use PowerShell in each geo-location."
confidence: "medium"
created: "2026-12-01"
updated: "2026-12-02"
roadmapModified: "2026-12-01T23:59:32"
changes:
  - date: "2026-12-01"
    note: "New briefing for roadmap item 582254: the preview label policy setting, its MP4 and Loop prerequisites, and the January CY2027 target across Worldwide and US Government clouds."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 52 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-01"
    note: "Corrected the first data exposure point and the risk rationale so they no longer say artifacts stay unlabelled without the setting, and removed an unsupported 'no other action' claim."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 56 statements not yet confirmed"
  - date: "2026-12-02"
    note: "Removed the unsupported claim that non-encrypting labels protect the stored recording and the manual relabelling checklist step; clouds and platforms now match the updated roadmap record (GCC, GCC High, DoD; Web added)."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 57 statements confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 51 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 3
verification:
  status: "held"
  date: "2026-12-20"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 51
  confirmed: 49
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "ab0662bfca98c23cffaa5a3c2c2496c5"
---

## What's changing

Microsoft plans for a labelled Teams meeting to apply its sensitivity label to the meeting's MP4 recording and its Loop meeting note. The roadmap item states that this happens when administrators enable label inheritance in the sensitivity label policy, and that Copilot and agent responses based on transcripts will then reflect the meeting's sensitivity.

Microsoft Learn already documents a label policy setting for this, **Apply meeting label to artifacts**, and marks it as preview. The page says it applies the meeting's label to recordings and their transcripts (.mp4 files) and to meeting notes (.loop files) at the time the artifact is saved to SharePoint or OneDrive. If the meeting label changes later, the inherited label does not change automatically. For MP4 files the setting needs MP4 label support turned on for SharePoint and OneDrive; without it, recordings are not labelled.

The roadmap item is **In development**, targeted for **January CY2027**, with General Availability as the release phase. It lists GCC, GCC High and DoD, on Android, Desktop, iOS, Mac and Web. The roadmap lists the item as in development, while Learn already documents the setting as preview.

## Why it matters

A meeting label can encrypt the invite and enforce meeting options, while the recording and notes are separate files in OneDrive or SharePoint. This setting carries the label's encryption and handling rules to those files, which matters most for meetings labelled highly confidential, where the recording is usually the most sensitive item. The roadmap ties it to Copilot: answers drawn from transcripts should reflect the meeting's sensitivity.

The roadmap describes inheritance as something administrators enable in the sensitivity label policy, and Learn documents it as a label policy setting to select. Once it is on, expect support calls from organisers who can no longer download a recording because its label encrypts it, and plan the relabelling route before enabling it.

## Risk assessment

**Data exposure**
- Selecting **Apply meeting label to artifacts** applies the meeting label to saved recordings and Loop notes; without it, this policy setting does not supply that inheritance.
- Learn says a downloaded recording whose label does not encrypt loses its labelling information.
- The inherited label is set when the file is saved. A later change to the meeting's label does not update it, so a meeting relabelled to a higher label leaves earlier artifacts at the old label until someone relabels them.

**Security & identity**
- Encrypted recordings respect the label's access permissions and usage rights. Learn says labels that encrypt MP4 files must use **Assign permissions now**, and the Loop page lists **Let users assign permissions** as unsupported for Loop components and pages, so meeting labels built on user-defined permissions need checking before inheritance is relied on.

**Autonomy & actions**
- The feature applies a label when a file is saved. For encrypted Loop content, Learn says Microsoft 365 Copilot honours the EXTRACT usage right and will not summarise it unless the user has that right.

**Change & support**
- Learn says recordings and transcripts with an encrypting label cannot be downloaded, though they play in SharePoint, Teams and Clipchamp. Organisers who need a copy must relabel the file from its **Details** pane, which needs permission to change an encrypting label.

## Cost and licensing

The Microsoft Purview service description lists **Manual Sensitivity Labeling for scheduled meetings** as included with Microsoft 365 E5/A5/G5, the Microsoft Purview Suite and the other suites it names, and Office 365 E5/A5. It lists **Manual Sensitivity Labeling for Teams online meetings** under the same suites plus Teams Premium. The Learn meetings page also warns that some of its options cannot be configured if a Teams Premium licence isn't found for the tenant.

Microsoft publishes no meter for this setting at the time of writing (December 2026). A licence statement specific to applying the meeting label to recordings and Loop notes is not yet published. Indirect costs are admin time to turn on MP4 label support in each geo-location and to handle relabelling requests from organisers.

## Scope

- **Who**: users in the label policy where **Apply meeting label to artifacts** is selected, for meetings that carry a sensitivity label. A meeting label needs the **Meetings** scope, which Learn says can't be selected unless **Files & other data assets** and **Emails** are also selected.
- **What**: MP4 recordings and their transcripts, and .loop meeting notes, saved to SharePoint or OneDrive.
- **Clouds**: GCC, GCC High and DoD, as the roadmap lists them.
- **Platforms**: Android, Desktop, iOS, Mac and Web, as the roadmap lists them.
- **Prerequisites**: MP4 label support (`EnableSensitivityLabelForVideoFiles`), and sensitivity labels enabled for SharePoint and OneDrive, which Learn names as required for labels on Loop components and pages.
- **Out of scope**: Learn says sensitivity labels can't be applied to live events.

## Governance guidance

### Before rollout
- Check whether MP4 label support is on by running `Get-SPOTenant | Select-Object EnableSensitivityLabelForVideoFiles` in SharePoint Online PowerShell, in each geo-location for Multi-Geo tenants.
- Confirm that sensitivity labels are enabled for SharePoint and OneDrive, so that Loop meeting notes can carry a label.
- Identify which label policies publish your meeting labels to organisers, and choose a pilot policy for **Apply meeting label to artifacts**.

### At rollout
- Turn on MP4 label support with `Set-SPOTenant -EnableSensitivityLabelForVideoFiles $true` before selecting the policy setting; without it recordings are not labelled.
- Select **Apply meeting label to artifacts** in the pilot label policy in the Microsoft Purview portal.
- Tell organisers that recordings of meetings with an encrypting label cannot be downloaded, and that relabelling from the file's **Details** pane is the route to a downloadable copy.

### After rollout
- Check recordings and Loop notes from pilot meetings in OneDrive or SharePoint to confirm the label is applied.
- Extend the setting to the remaining label policies once the pilot shows no download or playback problems.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a label policy applies the meeting's sensitivity label to recordings, transcripts and Loop meeting notes</strong><br><small>User</small><br><small class="controls__note">Preview on Learn. Applies to the users and groups the label policy is published to. MP4 files are labelled only with the next row set.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information Protection › Publishing policies › Label policies › Publish label › Apply meeting label to artifacts <a href="https://learn.microsoft.com/purview/sensitivity-labels-meetings#configure-a-corresponding-sensitivity-label-publishing-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether MP4 recordings and transcripts in SharePoint and OneDrive can carry a sensitivity label</strong><br><small>Tenant</small><br><small class="controls__note">Run per geo-location in Multi-Geo tenants. The same setting controls Clipchamp project labels.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -EnableSensitivityLabelForVideoFiles $true</code> <a href="https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether sensitivity labels can be applied to files in SharePoint and OneDrive, including Loop components and pages</strong><br><small>Tenant</small><br><small class="controls__note">Prerequisite for labels on Loop content. Portal route needs a global administrator; Multi-Geo tenants must use PowerShell in each geo-location.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Information Protection › Sensitivity labels › Turn on now <a href="https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -EnableAIPIntegration $true</code> <a href="https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The artifact setting is a label policy setting, so it is scoped like the rest of that policy to the users and groups it is published to; Learn does not say whether the organiser or the participants decide which policy applies. Learn marks the setting as preview at the time of writing (December 2026). Learn says the portal route to enable labels for SharePoint and OneDrive needs a global administrator, and the PowerShell route an account with SharePoint admin privileges; Multi-Geo tenants must use PowerShell for every geo-location. The MP4 setting also controls sensitivity labels for Clipchamp projects, so changing it affects Clipchamp as well.

## Open questions

- Will the general release keep **Apply meeting label to artifacts** as one setting for recordings and Loop notes, or split them? Watch the Learn meetings page and Message center.
- Will Microsoft publish a Security & Compliance PowerShell advanced setting for artifact inheritance in the `Set-LabelPolicy` reference?
- Does inheritance need Teams Premium for the organiser, or only for labelling the meeting itself? The Purview service description does not say.
- The roadmap record lists only GCC, GCC High and DoD for the January CY2027 target; how does that relate to the preview setting Learn already documents? Watch the roadmap item and Message center.

<!-- rationale
risk: Medium. Left at its default, this setting does not automatically carry the meeting label to recordings and Loop notes; once enabled, encrypting labels stop recordings being downloaded, which changes how people share them.
cost: Low. The cost is admin time to configure label policies and MP4 support; labelling Teams online meetings is licensed with Microsoft 365 E5-level suites plus Teams Premium, and nothing specific to inheritance is published.
impact: Medium. Meeting organisers and anyone who downloads or shares recordings of labelled meetings notice; meetings without a label are not affected.
-->

<!-- verifier-findings (2026-12-20, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] What's changing; controls[0].note; Governance controls; Open questions / behaviour: Learn marks Apply meeting label to artifacts as preview in December 2026. | Found: Searched: "Apply meeting label to artifacts" "preview" and "generally available"; opened sensitivity-labels-meetings with Learn fetch and web fetch. The current page documents the setting without a preview designation. | Fix: Remove the preview designation from What's changing, controls[0].note, Governance controls and the final Open questions bullet. Say 'Learn already documents the setting' while retaining the roadmap's In development status; do not infer General Availability from the missing preview designation.
- [contradicted, blocker] controls[1].ui; Governance controls: second row / absence: No admin UI is documented for enabling MP4 sensitivity label support. | Found: Option 1: Microsoft Purview portal ... Go to Settings > Information Protection > MP4 video file support. ... Enable MP4 video file support. | Fix: Set controls[1].ui to surface 'Microsoft Purview portal', path 'Settings > Information Protection > MP4 video file support', docs 'https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files', and render that path instead of 'Not yet documented' in the existing table row. Keep the PowerShell call. | Source: https://learn.microsoft.com/purview/sensitivity-labels-sharepoint-onedrive-files
-->
