---
title: "Viva Engage: preview discussion posts before publishing on the web"
slug: "microsoft-viva-discussion-post-previews"
roadmapId: 566699
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Authors in Viva Engage on the web can preview how a discussion post will look before publishing it. Microsoft Learn documents no admin setting for it; no admin action is needed beyond updating user guidance."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "September CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "The Viva Engage service description lists discussions for Small Business, Enterprise and Education plans, and users on bundled Microsoft 365 plans such as Microsoft 365 Enterprise receive a Viva Engage Core licence. Nothing specific to post previews is published."
audiences: ["service-owner","change-adoption","m365-admin"]
tags: ["viva-engage","user-experience"]
sources:
  - title: "Microsoft 365 Roadmap: Microsoft Viva: Discussion Post Previews"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=566699"
    kind: "roadmap"
  - title: "Viva Engage service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/viva-engage-service-description/viva-engage-service-description"
    kind: "learn"
  - title: "Manage Viva Engage Core user licenses in Microsoft 365"
    url: "https://learn.microsoft.com/viva/engage/manage-engage-licenses-microsoft-365"
    kind: "learn"
  - title: "Rich text formatting for Viva Engage posts"
    url: "https://learn.microsoft.com/viva/engage/get-started-with-viva-engage/rich-text-formatting"
    kind: "learn"
  - title: "Configure conversation settings for the Viva Engage network"
    url: "https://learn.microsoft.com/viva/engage/configure-your-viva-engage-network/engage-conversation-settings"
    kind: "learn"
  - title: "Control access to features in Microsoft 365"
    url: "https://learn.microsoft.com/viva/feature-access-management"
    kind: "learn"
  - title: "Use the Microsoft Graph API to work with Viva Engage"
    url: "https://learn.microsoft.com/graph/api/resources/engagement-api-overview?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["microsoft-viva-new-post-creation-experience-in-viva-enage","microsoft-viva-inline-images-in-discussion-posts","microsoft-viva-engage-improved-shared-messages-end-user-experience"]
controls:
  - governs: "Tenant-wide switch for discussion post previews"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting specific to discussion post previews in the Engage admin center, feature access management or Microsoft Graph at the time of writing (December 2026)."
confidence: "low"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-10-07T23:01:35"
changes:
  - date: "2026-12-07"
    note: "New briefing: discussion post previews in Viva Engage on the web, with no admin setting documented on Microsoft Learn."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 38 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 38 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 43 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-28"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 43
  confirmed: 42
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "c0688e3ce632459346ccd8164c569b52"
---

## What's changing

Roadmap item 566699 adds a preview step for discussion posts: before publishing, users can review how their post will appear, to catch formatting issues and check the content. The roadmap names the product only as Microsoft Viva. Discussions are a Viva Engage post type, listed in the [Viva Engage service description](https://learn.microsoft.com/office365/servicedescriptions/viva-engage-service-description/viva-engage-service-description) alongside polls, praise, announcements and questions, so this briefing treats it as an Engage change.

Microsoft Learn does not describe this feature at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description. Microsoft has not stated whether the preview reaches every user on arrival or depends on a setting. The roadmap lists Web as the only platform, while Viva Engage [rich text formatting](https://learn.microsoft.com/viva/engage/get-started-with-viva-engage/rich-text-formatting) is documented for the Viva Engage mobile app, the desktop app and the web client.

The roadmap status is Launched, with General Availability targeted for September CY2026, in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

This is an authoring aid, not a new data path. As the roadmap describes it, the author sees their own post before it goes out, which should mean fewer published posts that need editing for broken lists or links. Microsoft has not stated what happens on arrival, and no source says existing posting behaviour changes.

The practical effect is on support and adoption rather than on security or spend. Community admins and help-desk staff may be asked about a new preview option, and internal how-to guides that show the Engage composer on the web may need updating. Because the roadmap lists only the web, people who post from the Engage mobile app or from Engage in Teams should not count on it until Microsoft lists those platforms.

## Risk assessment

**Data exposure**
- No new data access is described: the roadmap describes the author reviewing their own post before publishing it.

**Security & identity**
- No change described.

**Autonomy & actions**
- No change: the preview is a step before the author publishes, and the roadmap describes nothing that posts on the author's behalf.

**Change & support**
- The discussion composer on Engage on the web gains a preview step. Microsoft Learn documents no admin setting for it at the time of writing (December 2026), so any confusion is handled through communication rather than a switch.

## Cost and licensing

- **Licence.** The [Viva Engage service description](https://learn.microsoft.com/office365/servicedescriptions/viva-engage-service-description/viva-engage-service-description) lists discussions as available in Small Business, Enterprise and Education plans. The [Manage Viva Engage Core user licenses](https://learn.microsoft.com/viva/engage/manage-engage-licenses-microsoft-365) page says users assigned a bundled Microsoft 365 plan such as Microsoft 365 Enterprise receive a Viva Engage Core licence. A preview is part of writing a discussion post, so it sits under that entitlement.
- **Meter.** No meter or charge is documented for this feature at the time of writing.
- **Indirect cost.** Time to update internal posting guides and brief community admins.
- **Not yet published.** A licence or price specific to discussion post previews.

## Scope

- **Who:** people who write discussion posts in Viva Engage on the web.
- **Platforms:** Web, as the roadmap lists it.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap lists it.
- **Release:** General Availability; status Launched, targeted for September CY2026.
- **Admin configuration:** Microsoft Learn documents no admin setting for this feature at the time of writing (December 2026).

## Governance guidance

### Before rollout
- Open Viva Engage on the web with a test account and start a discussion post to see whether the preview step is present in your tenant, since the roadmap status is Launched.
- Tell community admins and corporate communicators that discussion posts on the web can be previewed before publishing, and that the roadmap lists no mobile or Teams platform for it.

### At rollout
- Update internal Engage posting guides and screenshots that show the discussion composer on the web.
- Brief the service desk that the preview is a step in the author's composer, with no admin setting documented on Microsoft Learn at the time of writing.

### After rollout
- Watch Message center and the Viva Engage admin pages on Microsoft Learn for an admin setting or for more platforms.
- Ask community managers whether previews reduce corrections to published discussion posts, and fold the answer into posting guidance.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch for discussion post previews</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting specific to discussion post previews in the Engage admin center, feature access management or Microsoft Graph at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant, group or user setting for discussion post previews at the time of writing (December 2026). The Engage [Conversation settings](https://learn.microsoft.com/viva/engage/configure-your-viva-engage-network/engage-conversation-settings) page lists File uploads, GIFs, URL metadata, Message translation, Abbreviated mentions, Private messages, Recommended comments, Move conversation and Report conversations. [Feature access management](https://learn.microsoft.com/viva/feature-access-management) lists AI Summarization as its Viva Engage feature, and the [Microsoft Graph Viva Engage API](https://learn.microsoft.com/graph/api/resources/engagement-api-overview?view=graph-rest-1.0) manages communities and roles.

## Open questions

- Is the discussion post preview offered to every Engage user on the web on arrival, or does it depend on a setting? Watch Message center and the Viva Engage admin pages on Microsoft Learn.
- Will previews reach the Viva Engage mobile apps and Viva Engage in Teams, which the roadmap item does not list?
- Does the preview cover other post types such as questions, polls, praise and announcements, or discussion posts only?
- Does the preview show how the post will look in other places it appears, such as Teams or the SharePoint Conversations web part, or only in Engage on the web?

<!-- rationale
risk: Low. The roadmap describes a review step on the author's own post before it is published; no new data access, sharing or automation is described.
cost: Low. Discussions come with Viva Engage in Microsoft 365 plans; the only cost shown is the time to update user guidance, and nothing specific to previews is published.
impact: Low. Noticed by people who write discussion posts in Viva Engage on the web; the roadmap describes no change for people who read posts.
-->

<!-- verifier-findings (2026-12-28, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters: first sentence / behaviour: Discussion post previews are not a new data path. | Found: Searched: Viva Engage discussion post preview data processing security publishing author automatic. Read roadmap, rich text formatting and service description; searched returned excerpts for discussion/preview. None establishes the preview's processing architecture or data path. | Fix: Replace 'This is an authoring aid, not a new data path.' with 'The roadmap describes an authoring aid and does not describe new data access.'
-->
