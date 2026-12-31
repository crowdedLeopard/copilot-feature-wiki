---
title: "Microsoft Teams: image viewer lets users scroll through a conversation's images and jump to the original message"
slug: "microsoft-teams-image-viewer-improvements-enable-scrolling-and-jumping-to-original-message"
roadmapId: 554924
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "The Teams image viewer on desktop, Mac and web gains scrolling through images shared earlier in a conversation and a header option that opens the original message. No admin setting is documented; brief the service desk."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop","Mac","Web"]
targetDate: "March CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "high"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's Teams service description says Teams is licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU, and lists Chat in every plan column. Nothing specific to the image viewer is published."
audiences: ["m365-admin","service-owner","change-adoption","end-user"]
tags: ["teams","user-experience","messaging-policy","targeted-release","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap item 554924"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=554924"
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
videos: []
related: ["microsoft-teams-add-alternate-text-to-images-shared-from-onedrive-and-sharepoint","microsoft-teams-open-message-links-in-new-window","microsoft-teams-pick-up-where-you-left-off-in-channels-on-desktop","targeted-release"]
controls:
  - governs: "Tenant or per-user switch for the new image viewer"
    scope: "tenant"
    ui: null
    api: null
    note: "Teams messaging policies and Set-CsTeamsMessagingPolicy list no setting for the image viewer at the time of writing (December 2026)."
confidence: "low"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-03-13T22:00:48"
changes:
  - date: "2026-12-11"
    note: "New briefing: image viewer scrolling and jump-to-message in Teams, rolling out; no admin setting documented."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 34 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 37 statements not yet confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 37 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 35 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 42 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 36 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 36
  confirmed: 35
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "63dfa01f7598f2ec0b944f0a204e74b0"
---

## What's changing

Microsoft is changing the Teams image viewer (the lightbox that opens when someone selects an image in a conversation). According to the roadmap item, users will be able to scroll through all previously shared images in a conversation, the image being viewed gets a clearer visual focus, and a new header option jumps directly to the original message where the image was posted.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. Microsoft has not stated whether the new viewer replaces the current one for every user automatically, or what happens on arrival.

The roadmap record lists the item as **Rolling out**, with a target of **March CY2026**, for General Availability and Targeted Release, on Desktop, Mac and Web. It was last modified on 13 March 2026, so the target month has passed while the status still reads Rolling out.

## Why it matters

This is a change to something users already have: the screen that opens when they select an image in a chat or channel conversation. Microsoft has not stated whether it arrives switched on, but no source describes a setting that holds it back, so plan on users meeting it as part of normal Teams updates and expect a small number of "where did my image viewer go" or "how do I get back to the message" calls.

For governance the change is minor. The roadmap describes navigation over images already shared in a conversation, not a new place to store, share or export them. The practical effect is that older images in a long conversation become quicker to find, and the jump to the original message puts each image back in its context, which can help users who review shared screenshots.

## Risk assessment

**Data exposure**
- The roadmap describes scrolling through images previously shared in a conversation; it names no new data source, storage location or export route. Expect older images in long conversations to surface more easily for anyone who opens the viewer there. No control specific to the viewer is documented (see the table).

**Security & identity**
- No change described: the roadmap mentions no new sign-in, permission or sharing behaviour.

**Autonomy & actions**
- No change described: the viewer displays images and navigates to the original message; the roadmap describes no action taken on the user's behalf.

**Change & support**
- Users on desktop, Mac and web see a changed viewer with new navigation. Microsoft Learn documents no setting in Teams messaging policies, and no parameter in Set-CsTeamsMessagingPolicy, that turns the new viewer on or off at the time of writing (December 2026), so support guidance is the main lever.

## Cost and licensing

**Licence.** The Microsoft Teams service description says Teams "can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU", and its feature table marks Chat as available in Teams Business plans, Teams Enterprise plans, GCC, GCC - High, DOD and Education. The image viewer is part of Teams conversations; Microsoft publishes nothing specific to it.

**Meter.** No meter is published for this feature.

**Indirect costs.** Service desk briefing and updates to any internal guides or screenshots that show how to view images in Teams.

## Scope

- **Users:** Teams users on the platforms the roadmap lists: Desktop, Mac and Web. Mobile is not listed on the roadmap item.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the record lists them.
- **Release phase:** General Availability and Targeted Release, per the record. See [/concepts/targeted-release/](/concepts/targeted-release/) for how early release works.
- **Configuration roles:** none documented, as no admin setting for the viewer is documented.
- **Prerequisites:** Microsoft has not published any beyond a Teams licence.

## Governance guidance

### Before rollout
- Brief service desk staff that the image viewer now scrolls through earlier images in a conversation and has a header option that opens the original message.
- Update internal user guides and screenshots that show how to open and close images in Teams chat on desktop, Mac and web.

### At rollout
- Open an image in a test conversation on desktop, Mac and web clients in your tenant to see whether the new viewer has arrived, since the record still lists the item as Rolling out.
- Tell users where the option to jump to the original message sits, once you have seen it in your tenant.

### After rollout
- Watch Message center for a post on roadmap item 554924 that states the default or adds a setting.
- Recheck the Teams messaging policies page and the Set-CsTeamsMessagingPolicy reference if users or teams ask for the viewer to be switched off.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant or per-user switch for the new image viewer</strong><br><small>Tenant</small><br><small class="controls__note">Teams messaging policies and Set-CsTeamsMessagingPolicy list no setting for the image viewer at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin control for the image viewer at the time of writing (December 2026). Teams messaging policies govern related chat features such as URL previews, Giphy, memes and stickers, and Set-CsTeamsMessagingPolicy has an AllowPasteInternetImage parameter for pasting internet-based images in compose; neither is described as governing how shared images are viewed.

## Open questions

- Does the new viewer reach every user automatically, or is it shown first to users in Targeted Release? Watch Message center.
- Will Microsoft add a messaging policy setting or a PowerShell parameter for the viewer? Watch the Teams messaging policies page.
- Which images does the scroll include: images pasted inline, images shared as files from OneDrive and SharePoint, or both?
- Will the same viewer come to Teams mobile, which the roadmap item does not list?

<!-- rationale
risk: Low. The roadmap describes a change to how images already shared in a conversation are displayed and navigated, with no new data source, sharing route or automated action.
cost: Low. The only cost the sources show is communication and service desk time; Teams licensing covers Chat, and no licence or meter specific to the image viewer is published.
impact: High. Anyone who opens a shared image in Teams on desktop, Mac or web is expected to meet the changed viewer once it reaches them.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] What's changing; Why it matters / behaviour: Selecting an image in a native Teams chat or channel conversation opens the lightbox image viewer. | Found: Searched: '"Teams" "select an image" "viewer"'; '"Teams" "lightbox" "original message"'. Opened Designing lightbox for your Microsoft Teams app; read Integrate media capabilities and media API search excerpts. None states this native conversation gesture. | Fix: Remove '(the lightbox that opens when someone selects an image in a conversation)' from What's changing. Replace the first sentence of Why it matters with 'This updates the existing Teams image viewer.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Scope: Release phase / behaviour: Targeted Release is an early-release mechanism. | Found: By opting-in to Targeted release, you and your users can be the first to see the latest updates and help shape the product by providing early feedback. | Fix: Add https://learn.microsoft.com/microsoft-365/admin/manage/release-options-in-office-365 to sources for the general early-release explanation. Keep this feature's phases attributed to the roadmap; do not imply that commercial Targeted Release enrollment can still be changed. | Source: https://learn.microsoft.com/microsoft-365/admin/manage/release-options-in-office-365
-->
