---
title: "Microsoft Teams: automatic removal of EXIF metadata from images shared in conversations"
slug: "microsoft-teams-automatic-removal-of-exif-data-from-shared-images"
roadmapId: 542795
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams desktop is to strip hidden photo metadata (EXIF), such as location and device details, from images shared in conversations. No admin action is needed, but teams that rely on photo metadata should be told."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "The Microsoft Teams service description says Teams is licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU. Nothing specific to EXIF removal is published."
audiences: ["m365-admin","compliance","change-adoption"]
tags: ["teams","privacy","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap item 542795"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=542795"
    kind: "roadmap"
  - title: "Manage messaging policies in Teams"
    url: "https://learn.microsoft.com/microsoftteams/messaging-policies-in-teams"
    kind: "learn"
  - title: "Set-CsTeamsMessagingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy"
    kind: "learn"
  - title: "Set-CsTeamsMessagingConfiguration"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
videos: []
related: ["microsoft-teams-qr-code-protection-in-teams-messaging","microsoft-teams-add-alternate-text-to-images-shared-from-onedrive-and-sharepoint"]
controls:
  - governs: "Whether Teams removes EXIF metadata from images shared in conversations"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no messaging policy setting or Teams PowerShell parameter for image metadata at the time of writing (December 2026)."
confidence: "low"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-01-30T23:15:49"
changes:
  - date: "2026-12-07"
    note: "New briefing: Teams desktop removes EXIF metadata from shared images; no admin setting is documented."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 31 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 29 statements not yet confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 31 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 30 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 34 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 30 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 30
  confirmed: 29
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "c4324d502574b2153d5fc7d67b46e012"
---

## What's changing

Microsoft plans for Teams to remove EXIF data (the hidden metadata a camera or phone writes into a photo) from images shared in conversations. The roadmap item says Teams will do this automatically, and describes it as a privacy protection that helps prevent sensitive information such as photo location and device details from being shared without the sender's knowledge.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. The roadmap does not say which sharing routes are covered (images pasted into a message, image files attached, images shared from OneDrive or SharePoint), whether chats and channels are treated alike, or whether images posted before the change are affected.

The roadmap item lists Desktop as the platform, General Availability and Targeted Release as release phases, and Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD as clouds. Its status is Rolling out, with a target of February CY2026.

## Why it matters

For most organisations this closes a small, easily missed leak: a photo taken on a phone and then shared from Teams on a desktop can carry the location where it was taken and details of the device. Because the roadmap describes the removal as automatic, expect it to reach users without any admin action.

The cost falls on teams that use photos as records, such as site inspections, facilities, insurance claims or incident reports, where the location and camera details inside the image may be what makes it useful. If they send those photos through Teams conversations on desktop, recipients should expect the metadata to be gone. Those processes need a route that keeps the metadata, tested before anyone relies on it.

## Risk assessment

**Data exposure**
- Reduces exposure: per the roadmap, location and device details no longer travel with images shared in conversations. The roadmap lists Desktop only, so do not assume photos shared from Teams on the web or on mobile are covered until Microsoft says so.

**Security & identity**
- No change: the roadmap describes no new identity, permission or sign-in behaviour.

**Autonomy & actions**
- No new action beyond the removal itself, which the roadmap describes as automatic.

**Change & support**
- Processes that read location or camera details from received photos lose them without warning, and Microsoft Learn documents no setting to keep them (see the controls table). Expect service desk reports of photos "missing" their location.
- Microsoft has not stated whether a copy of the original image, with its metadata, is kept anywhere, which matters to teams that use Teams images as evidence.

## Cost and licensing

The Microsoft Teams service description says Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU, and that all supported subscription plans are eligible for access to the Teams desktop clients. EXIF removal is described as part of sharing images in Teams conversations; neither the roadmap item nor the service description names a separate licence, add-on or charge for it.

The indirect cost is admin and change time: testing the behaviour, telling teams that depend on photo metadata, and setting up and testing another route for photos whose metadata must be kept.

## Scope

- **Users:** people who share images in Teams conversations from the desktop client, per the roadmap item. Other clients are not listed.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap item lists them.
- **Release phases:** General Availability and Targeted Release.
- **Roles and settings:** Microsoft Learn documents no admin setting for this behaviour at the time of writing (December 2026).
- **Prerequisites:** Not stated.

## Governance guidance

### Before rollout
- Identify business processes that send photos through Teams chats or channels and use the location or device details in the received image, such as inspections, claims or incident reporting.
- Test on a desktop client in the Targeted Release ring: share a photo with known location data in a chat and inspect the copy the recipient downloads.
- Agree another route for photos whose metadata must be kept, and test that the route keeps it.

### At rollout
- Tell the affected teams that Teams desktop removes location and device details from images shared in conversations, and which route to use instead.
- Brief the service desk so that reports of photos without location or camera details are recognised as this change.

### After rollout
- Test, with a sample item, whether the copy of a shared image that your retention or eDiscovery process returns has its EXIF data, before relying on Teams images as evidence.
- Watch Message center and the Teams admin documentation for a post on this item that names the clients covered or adds a setting.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Teams removes EXIF metadata from images shared in conversations</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no messaging policy setting or Teams PowerShell parameter for image metadata at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns this removal on or off at the time of writing (December 2026). The messaging policy settings in the Teams admin center documentation, and the parameters of Set-CsTeamsMessagingPolicy and Set-CsTeamsMessagingConfiguration, include none for image metadata or EXIF. Until Microsoft documents one, organisations that need the metadata can manage this through process: send photos whose metadata matters by a route that has been tested to keep it.

## Open questions

- Which sharing routes does the removal cover: images pasted into a message, attached image files, images shared from OneDrive or SharePoint? Watch the Teams documentation on Microsoft Learn and Message center.
- Does it apply to Teams on the web, Mac and mobile, or to the desktop client listed on the roadmap item?
- Is a copy of the original image, with its metadata, kept anywhere, for example in the sender's storage or in what retention and eDiscovery return?
- Will Microsoft add a messaging policy setting or PowerShell parameter to keep metadata for specific users or teams?
- Are images posted before the change altered, or only images shared after it?

<!-- rationale
risk: Low. The change removes location and device details from shared images rather than exposing anything new; the side effect is lost metadata for processes that use it.
cost: Low. The roadmap item names no separate licence or charge; the known cost is admin time to test the change and tell affected teams.
impact: Medium. Every desktop user who shares a photo in a conversation is affected, but mainly teams that rely on location or device details in received photos will notice.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Change & support, first bullet / behaviour: Processes that use location or camera details lose them without warning. | Found: Searched: '"Teams" "EXIF" "warning"'; read the roadmap and Manage messaging policies in Teams. Neither states whether removal produces a warning; the roadmap's 'without your knowledge' concerns disclosure of metadata, not notification of removal. | Fix: Remove 'without warning' from the first Change & support bullet.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: EXIF definition; Why it matters: photo metadata / behaviour: A camera or phone can write hidden EXIF metadata into a photo. | Found: Windows Camera pipeline uses the Windows WIC JPEG encoder to consume EXIF metadata obtained from MF\_CAPTURE\_METADATA\_EXIF and muxes this with image pixel data into a JPEG file | Fix: Replace '(the hidden metadata a camera or phone writes into a photo)' with '(the hidden photo metadata that the roadmap says can include photo location and device details)'. This keeps the definition within the cited roadmap evidence. | Source: https://learn.microsoft.com/windows-hardware/drivers/stream/mf-capture-metadata
- [supported, minor] Governance guidance: Before rollout, Targeted Release test / availability: Targeted Release provides an opportunity to test Microsoft Teams updates before broader release. | Found: Targeted release allows admins, change managers, or anyone else responsible for Microsoft 365 updates to prepare for the upcoming changes by letting them: - Test and validate new updates before they're released to all users in the organization. | Fix: Replace 'Test on a desktop client in the Targeted Release ring: share a photo with known location data in a chat and inspect the copy the recipient downloads.' with 'Test on a desktop client: share a photo with known location data in a chat and inspect the copy the recipient downloads.' This removes dependence on an uncited option whose commercial enrollment is frozen and whose retirement starts in January 2027. | Source: https://learn.microsoft.com/microsoft-365/admin/manage/release-options-in-office-365
-->
