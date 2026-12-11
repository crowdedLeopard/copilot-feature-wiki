---
title: "Microsoft Teams: Quick Share for images in chats and channels"
slug: "microsoft-teams-quick-share-for-images"
roadmapId: 560816
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams extends Quick Share to images, so users can copy a link to an image or share it to other chats and channels from hover, right-click and overflow menus. Rolling out; no admin setting is documented, so the task is telling users and the help desk."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop","Mac","Web"]
targetDate: "June CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's Teams service description says Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU, and lists Chat in every plan column. Nothing specific to Quick Share for images is published."
audiences: ["m365-admin","change-adoption"]
tags: ["teams","sharing","channels","messaging-policy","user-experience","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap: Microsoft Teams: Quick Share for Images"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=560816"
    kind: "roadmap"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Manage messaging policies in Teams"
    url: "https://learn.microsoft.com/microsoftteams/messaging-policies-in-teams"
    kind: "learn"
  - title: "Set-CsTeamsMessagingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy"
    kind: "learn"
  - title: "Set-CsTeamsFilesPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsfilespolicy"
    kind: "learn"
videos: []
related: ["microsoft-teams-search-in-quick-sharing-experience","microsoft-teams-automatic-removal-of-exif-data-from-shared-images","microsoft-teams-add-alternate-text-to-images-shared-from-onedrive-and-sharepoint","microsoft-teams-qr-code-protection-in-teams-messaging"]
controls:
  - governs: "Whether Quick Share for images is available to users"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for this feature in messaging policies or the Teams PowerShell references at the time of writing (December 2026)."
confidence: "low"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-06-02T23:00:40"
changes:
  - date: "2026-12-11"
    note: "New briefing: Quick Share for images in Teams chats and channels, rolling out with no documented admin setting."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 37 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-11"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 37
  confirmed: 35
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "2785fba8d5946bbf09add50d363eceaf"
---

## What's changing

Microsoft Teams is extending Quick Share to images. The roadmap item states that users will be able to copy links to images or share them across chats and channels, reaching Quick Share from hover, right-click and overflow menus and from shared tabs, while existing permissions are preserved.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. The roadmap does not say what "preserving existing permissions" means for someone in the destination chat or channel who could not see the image before, whether sharing creates a copy or a link, or whether the options work in chats with people outside the organisation. Microsoft has not stated whether the options appear for every user on arrival or whether any setting turns them on.

The roadmap item lists the change as **Rolling out**, with a target of June CY2026, for General Availability and Targeted Release, on Desktop, Mac and Web. The target month has passed while the status still reads Rolling out. No Message Center post for this item was supplied.

## Why it matters

For most tenants this is a convenience change to something users already do, and the decision it raises is about communication rather than configuration. Microsoft has not stated what happens on arrival, but no source says that who can see an image changes: the roadmap's own description is that existing permissions are preserved.

The point worth checking is reach. Making it quicker to pass an image from one conversation to another makes it easier to drop a screenshot of sensitive content into a large channel. Microsoft Learn documents no setting that turns Quick Share for images off at the time of writing (December 2026), so the practical levers are user guidance and a pilot that shows what a recipient outside the original conversation actually sees.

## Risk assessment

**Data exposure**
- Quick Share shortens the route for re-sharing an image into another chat or channel. The roadmap says existing permissions are preserved, but Microsoft has not documented how a recipient who could not see the original image is treated. Test this with Targeted Release users before the wider tenant relies on it.

**Security & identity**
- No change described: the roadmap names no new sign-in, consent or identity.

**Autonomy & actions**
- No change: a user chooses each image to copy or share; nothing is shared automatically.

**Change & support**
- New Quick Share entries appear in hover, right-click and overflow menus and in shared tabs on desktop, Mac and web. Expect questions from recipients who cannot open a shared image, since the permission behaviour is not documented.

## Cost and licensing

**Licence.** The [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) says Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU, and its feature table lists Chat as available in the Business, Enterprise, GCC, GCC High, DoD and Education columns. No separate licence, add-on or meter for Quick Share for images is published at the time of writing (December 2026).

**Indirect costs.** Adoption and help-desk time to explain the new sharing options, and admin time to run a short pilot of how shared images behave for recipients.

## Scope

- **Users:** people who share images in Teams chats and channels; the roadmap does not narrow this further.
- **Platforms:** Desktop, Mac and Web, as the roadmap record lists them. Mobile is not listed on the record.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the record lists them.
- **Rollout:** General Availability and Targeted Release; status Rolling out, target June CY2026.
- **Prerequisites:** the roadmap record states none.

## Governance guidance

### Before rollout
- Brief the help desk that Quick Share options for images appear from hover, right-click and overflow menus and from shared tabs in Teams on desktop, Mac and web.
- Pilot the feature with Targeted Release users and check what a person in the destination chat or channel sees when they could not see the original image.
- Test whether Quick Share for images is offered in chats with external or guest users, before telling users how to use it there.

### At rollout
- Tell users, through your usual Teams adoption channel, that they can copy links to images or share them to other chats and channels, and that they should check the audience before sharing screenshots.

### After rollout
- Review help-desk tickets for recipients who cannot open a shared image, and raise unexpected behaviour with Microsoft support.
- Check the Microsoft 365 Roadmap item for a change of status from Rolling out, and Microsoft Learn and Message center for an admin page or setting.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Quick Share for images is available to users</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for this feature in messaging policies or the Teams PowerShell references at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no switch, at tenant or user level, for Quick Share for images at the time of writing (December 2026). Messaging policies in the Teams admin center control which chat and channel messaging features are available to users, and their published list of settings does not include Quick Share. The Set-CsTeamsMessagingPolicy and Set-CsTeamsFilesPolicy references list no parameter for it either. Until Microsoft documents a control, the feature is governed only by guidance to users.

## Open questions

- What does "preserving existing permissions" mean when an image is shared into a chat or channel whose members could not see the original? Watch for a Microsoft Learn page on the feature.
- Will Microsoft add a messaging policy setting, or another control, to turn Quick Share for images off? Watch Message center.
- Is Quick Share for images offered in chats with external (federated) users and guests?
- When will rollout complete, given that the June CY2026 target has passed while the status reads Rolling out?

<!-- rationale
risk: Low. The roadmap describes quicker ways to copy links to images and share them that preserve existing permissions; it describes no new storage location, sign-in or automated action.
cost: Low. The only cost the sources show is communication and help-desk time; Teams comes with qualifying Microsoft 365 offerings or a standalone SKU, and no separate licence or meter for this feature is published.
impact: Medium. Users who share images in Teams chats and channels on desktop, Mac and web see new Quick Share options; the change adds options rather than changing what is already shared.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Nothing is shared automatically. | Found: Searched: 'Teams Quick Share images automatically shared user chooses' and 'Quick Share images'; read roadmap and cited policy references. They do not state that no automatic sharing occurs. | Fix: Replace 'No change: a user chooses each image to copy or share; nothing is shared automatically.' with 'The roadmap describes users copying links or sharing images through Quick Share menus; it describes no automated action.'
- [contradicted, blocker] Governance controls: final sentence / absence: Until a dedicated control is documented, Quick Share for images is governed only by guidance to users. | Found: If your organization has Microsoft Purview Data Loss Prevention (DLP), you can define policies that help prevent people from sharing sensitive information in a Microsoft Teams channel or chat session. | Fix: Replace 'Until Microsoft documents a control, the feature is governed only by guidance to users.' with 'No dedicated availability switch for Quick Share for images is documented at the time of writing (December 2026).' The absence of that switch does not establish that general Teams governance is absent. | Source: https://learn.microsoft.com/purview/dlp-microsoft-teams
-->
