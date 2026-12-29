---
title: "OneDrive: shared folder links open in the People view of the user's own OneDrive"
slug: "onedrive-upcoming-change-to-shared-folder-experience-in-microsoft-onedrive"
roadmapId: 479965
topic: "modern-work"
products: ["OneDrive"]
summary: "Links to shared folders from Teams, email and elsewhere will open the folder inside a new People view of the user's own OneDrive on the web. No admin setting is documented; plan user communication."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "high"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "The OneDrive service description states that OneDrive is included in Microsoft 365 and Office 365 plans, in SharePoint plans, and as a standalone plan. Nothing specific to the People view or this navigation change is published."
audiences: ["m365-admin","service-owner","change-adoption","end-user"]
tags: ["onedrive","sharing","user-experience","teams"]
sources:
  - title: "OneDrive service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/onedrive-for-business-service-description"
    kind: "learn"
  - title: "Manage sharing settings for SharePoint and OneDrive in Microsoft 365"
    url: "https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off"
    kind: "learn"
  - title: "Set-SPOTenant"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 479965"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=479965"
    kind: "roadmap"
videos: []
related: ["onedrive-improved-shared-file-experience-on-iphone-and-ipad","oversharing","onedrive-refreshed-file-browsing-and-filtering-experience-in-onedrive-web","m365-the-next-generation-of-file-and-folder-sharing"]
controls:
  - governs: "Whether shared folder links open in the People view of the user's own OneDrive"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin setting for this change at the time of writing (December 2026)."
confidence: "low"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2026-07-28T22:43:45"
changes:
  - date: "2026-12-09"
    note: "New briefing: shared folder links will open in a People view in the user's own OneDrive on the web; no admin setting documented."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 27 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 31 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 36 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 36
  confirmed: 35
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "15fae794eaa708d7b9d26ab34574b97f"
---

## What's changing

Microsoft plans to change where a shared folder opens. According to the roadmap item, when a user clicks a link to a shared folder from Teams chat, channels, email or other places, they will navigate to that folder within the **People view** of their own OneDrive. The roadmap describes this new view as organised by people, showing and giving access to all the files and folders that have been shared with the user.

Microsoft Learn does not describe this feature at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description. The roadmap item describes this as what happens when a user clicks a shared folder link, and mentions no admin setting or user choice.

The roadmap item is **In development**, with a target of **May CY2026** for General Availability on the web, in the Worldwide (Standard Multi-Tenant) cloud. That target month has passed while the status still reads In development, so the date is likely to move; no Message Center post was supplied for this item.

## Why it matters

This changes a step users take many times a week: opening a folder someone shared with them. Expect questions to the helpdesk when the folder opens in the user's own OneDrive rather than where people are used to seeing it, and expect internal guides, training material and screenshots that show the old destination to go out of date. The roadmap item describes the change as applying to users who click a shared folder link, and Microsoft Learn documents no admin setting to hold it back at the time of writing, so plan on users meeting it without warning unless you tell them first.

Because the People view gathers everything shared with a user in one place, users may also rediscover files and folders that were shared with them long ago. The roadmap describes no new access, but the view can surface old sharing that owners have forgotten about.

## Risk assessment

**Data exposure**
- The roadmap describes the People view as showing all the files and folders that have been shared with the user. It describes no change to sharing permissions, so the exposure is visibility: older shares become easier for recipients to find. See [/concepts/oversharing/](/concepts/oversharing/) for finding and fixing broad sharing at source.

**Security & identity**
- No change described: the roadmap item says nothing about sign-in, guest access or link types.

**Autonomy & actions**
- No change: the feature is a navigation and view change and takes no action on its own.

**Change & support**
- Users clicking shared folder links in Teams and email will land in a different place. Microsoft Learn documents no setting to defer or turn off the change at the time of writing, so plan to rely on user communication.
- Adoption material that shows where a shared folder link opens will need new screenshots once the change reaches your tenant.

## Cost and licensing

**Licence.** The [OneDrive service description](https://learn.microsoft.com/office365/servicedescriptions/onedrive-for-business-service-description) states that OneDrive is included in Microsoft 365 and Office 365 plans, in SharePoint plans, and can also be purchased as a standalone plan. The People view is a view inside OneDrive on the web.

**Meter.** No meter is documented for this feature at the time of writing.

**Indirect costs.** Admin and adoption time to update guidance and brief the helpdesk.

**Not yet published.** A licence statement specific to the People view or this navigation change.

## Scope

- **Users:** anyone who opens a link to a shared folder from Teams chat, channels, email or other places, according to the roadmap item.
- **Platforms:** Web, as the roadmap record lists it.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the record lists it. No other cloud is listed on the roadmap item.
- **Release phase:** General Availability, target May CY2026, status In development.
- **Prerequisites:** Not yet documented.

## Governance guidance

### Before rollout
- Brief the helpdesk that shared folder links from Teams and email will open in the People view of the user's own OneDrive, using the roadmap item's wording.
- Find internal guides and training material that show where a shared folder link opens, and mark them for update.
- Watch Message center for a post on roadmap item 479965, which may give a rollout window and any setting.

### At rollout
- Send users a short notice explaining that shared folders now open in the People view of their own OneDrive on the web.
- Capture new screenshots from a pilot user once the change appears, and update the guides marked earlier.

### After rollout
- Review helpdesk tickets about shared folder links in the first weeks and add answers to the knowledge base.
- Remind content owners to review old sharing, since recipients can now find items shared with them in one view.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether shared folder links open in the People view of the user's own OneDrive</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin setting for this change at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The SharePoint admin center's organisation-level sharing settings (Policies > Sharing), which a SharePoint Administrator manages, list no setting for the People view or for where shared folder links open, and the Set-SPOTenant reference lists no parameter for it at the time of writing (December 2026). Sharing settings decide what can be shared; the roadmap describes this change as one of where shared content opens.

## Open questions

- Will Microsoft provide a tenant setting to defer or opt out of opening shared folder links in the People view? Watch Message center and the Set-SPOTenant reference.
- What is the new rollout date, given the May CY2026 target has passed while the item is still In development?
- Does the change apply to links opened in Teams desktop and mobile, or only when the folder opens in OneDrive on the web?
- Does the People view include items shared by guests and external users, and how are they grouped?

<!-- rationale
risk: Low. The roadmap item describes a new place to open files and folders already shared with the user, and describes no change to who can open what.
cost: Low. OneDrive is included in Microsoft 365 and Office 365 plans; the only cost the sources show is the time to update guidance and answer user questions. No feature-specific licence is published.
impact: High. Users who click a shared folder link in Teams chat, channels or email will land in a new place, which is a change to default behaviour.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The feature takes no action on its own. | Found: Searched: "OneDrive" "People view" "automatic"; "OneDrive" "People view" licensing pricing prerequisites automatic actions. Read roadmap, OneDrive service description and search results; none states a guarantee against independent actions. | Fix: Replace the Autonomy & actions bullet with: 'The roadmap describes navigation to the People view after a user clicks a shared folder link.'
-->
