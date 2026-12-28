---
title: "Viva Engage: theme moderation matches images as well as text"
slug: "microsoft-viva-engage-detect-moderated-themes-in-images"
roadmapId: 534607
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Microsoft plans to let Viva Engage theme moderation match images to moderation themes, as it does text. Tenants that run themes with auto-mute or blocking should check how those themes will treat images; target June CY2027."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "June CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "add-on"
  notes: "Theme moderation requires at least 50% of users in the organisation to have the Viva Suite licence or the Viva Employee Communications and Communities licence. Licensing specific to image matching is not yet published."
audiences: ["m365-admin","service-owner","compliance","change-adoption"]
tags: ["viva-engage","content-moderation","ai"]
sources:
  - title: "Microsoft 365 Roadmap 534607"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=534607"
    kind: "roadmap"
  - title: "Advanced moderation in Viva Engage"
    url: "https://learn.microsoft.com/viva/engage/manage-security-and-compliance/manage-data-compliance"
    kind: "learn"
  - title: "Enable advanced moderation from the admin center"
    url: "https://learn.microsoft.com/viva/engage/comms-dashboard-advanced-moderation"
    kind: "learn"
  - title: "Admin roles for Advanced moderation and Keyword monitoring"
    url: "https://learn.microsoft.com/viva/engage/lmc-keyword-monitoring-admin-article"
    kind: "learn"
  - title: "AI summarization in Viva Engage"
    url: "https://learn.microsoft.com/viva/engage/engage-ai-summarization"
    kind: "learn"
  - title: "AI Summarization and theme extraction FAQ"
    url: "https://learn.microsoft.com/viva/engage/lmc-ai-summ-and-theme-extraction-faq"
    kind: "learn"
  - title: "Control access to features in Microsoft 365"
    url: "https://learn.microsoft.com/viva/feature-access-management"
    kind: "learn"
  - title: "Control access to features in Microsoft 365 using PowerShell"
    url: "https://learn.microsoft.com/viva/manage-access-policies"
    kind: "learn"
  - title: "Control who can access features in Microsoft Viva using the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/viva/control-access-admin-center"
    kind: "learn"
  - title: "Use the Microsoft Graph API to work with Viva Engage"
    url: "https://learn.microsoft.com/graph/api/resources/engagement-api-overview?view=graph-rest-1.0"
    kind: "learn"
videos: []
related: ["microsoft-viva-block-posts-with-theme-moderation","content-moderation","microsoft-viva-advanced-moderation-access-control-for-corporate-communicators","microsoft-viva-inline-images-in-discussion-posts","viva-feature-access-management"]
controls:
  - governs: "Separate switch for matching images to themes"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no image-specific setting at the time of writing (December 2026); themes are the control."
  - governs: "Whether a theme blocks new posts, comments and replies that match it"
    scope: "tenant"
    ui:
      surface: "Viva Engage"
      path: "Communications dashboard > Advanced moderation > Add theme > Block new content"
      docs: "https://learn.microsoft.com/viva/engage/manage-security-and-compliance/manage-data-compliance"
    api: null
    note: "Theme moderation is disabled by default. Blocks don't apply to network admins, corporate communicators and designated leaders."
  - governs: "Whether a theme auto-mutes matching conversations"
    scope: "tenant"
    ui:
      surface: "Viva Engage"
      path: "Communications dashboard > Advanced moderation > Add theme > Auto-mute"
      docs: "https://learn.microsoft.com/viva/engage/manage-security-and-compliance/manage-data-compliance"
    api: null
    note: "Muting removes the thread from the Home feed, storylines feed and email digests and doesn't notify users."
  - governs: "Whether a corporate communicator has the advanced moderation permission to create and manage themes"
    scope: "user"
    ui:
      surface: "Viva Engage admin center"
      path: "Setup & Configuration > Admin Roles"
      docs: "https://learn.microsoft.com/viva/engage/lmc-keyword-monitoring-admin-article"
    api: null
    note: "Off by default. Verified Admins, Network Admins and Engage Admins can assign it."
  - governs: "Whether Viva Engage AI Summarization, which theme moderation is built on, processes threads"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Manage feature access > Create a policy > app > feature > Access setting"
      docs: "https://learn.microsoft.com/viva/control-access-admin-center"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaEngage -FeatureId <featureId from Get-VivaModuleFeature> -Name <policy name> -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/viva/manage-access-policies"
    note: "Engage admin. A tenant-wide disable stops processing except where a user or group enablement policy overrides it; Microsoft documents such a policy as a way to prevent deletion of all summarization data. Not image-only."
confidence: "medium"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2026-07-15T22:55:27"
changes:
  - date: "2026-12-09"
    note: "New briefing: planned image matching for Viva Engage theme moderation, with the theme, permission and AI Summarization controls that govern it."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 56 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-09"
    note: "Corrected the AI Summarization shutdown and history-deletion statements: user or group enablement policies override a tenant-wide disable and can prevent deletion of summarization data."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 61 statements confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 71 statements confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 75 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-28"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 75
  confirmed: 75
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "9e07c96a2d034ce95e63922af9c94b20"
---

## What's changing

Microsoft plans to extend theme moderation in Viva Engage so that images, not only text, can match a moderation theme. The roadmap item describes it in one sentence: "With this update, images can now match to themes, just like text."

Theme moderation is part of advanced moderation in the Engage Communications dashboard. It uses a large language model (LLM) to match conversations against themes that admins describe in plain words, such as "offensive language". Today a theme can monitor matching conversations, auto-mute them so they leave the Home feed, storylines feed and email digests, or block new posts, comments and replies whose content matches. Microsoft Learn does not describe image matching yet, so what follows about its behaviour is the roadmap's description; the Learn pages describe matching of message content and conversations.

Microsoft has not stated whether themes that a tenant already runs will start matching images automatically when the update arrives, or whether image matching is a separate choice per theme.

The roadmap item is **In development**, targeted for **June CY2027**, in both Preview and General Availability release phases, on Web, for the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

Images shared in Engage would come within reach of the same automated decisions that already act on text. Where a theme is set to auto-mute or to block, an image could mute a conversation or stop a post from publishing, with no person reviewing it first; blocked messages do not appear in the moderation dashboard, so a wrongly blocked image post leaves nothing there for moderators to review.

Microsoft has not stated what happens on arrival. Tenants that have never configured theme moderation have no themes for images to match, since theme moderation is disabled by default. Tenants that run themes, particularly blocking ones, should plan to test how those themes treat images before the target date.

## Risk assessment

**Data exposure**
- Theme moderation is built on the Viva Engage AI Summarization service, which is enabled by default and processes data across all users in the network. Image matching would bring images into that processing; Microsoft has not described how images are processed or stored.
- Microsoft's FAQ says theme extraction features only access content within communities and groups that each user has permission to view.

**Security & identity**
- Whoever can create themes will decide what images are flagged, muted or blocked. That is verified admins, network admins and corporate communicators given the advanced moderation permission, which is off by default (see controls).
- Blocks don't apply to content from network admins, corporate communicators and designated leaders, so those accounts' images would not be stopped by a blocking theme.

**Autonomy & actions**
- Auto-mute and blocking act automatically on an LLM match. Themes written with text in mind may match images in ways their authors did not intend; Microsoft's page already advises experimenting to find the best results for a theme.
- Muting conversations doesn't notify users, so a poster whose image triggers auto-mute is not told.

**Change & support**
- A user whose content is blocked sees a message that it can't be published and can edit or discard it. Expect questions from people whose image posts are refused, with no text in them to explain why.

## Cost and licensing

**Licence.** The advanced moderation Learn page states that theme moderation requires at least 50% of users in the organisation to have the Viva Suite licence or the Viva Employee Communications and Communities licence. Image matching is described by the roadmap as part of theme moderation, so this is the requirement it sits under. Keyword monitoring, detected conversations and the advanced moderation destination are included in the Microsoft 365 enterprise plan.

**Meter.** The advanced moderation pages publish no consumption meter for theme moderation at the time of writing (December 2026).

**Indirect costs.** Moderator time to test existing themes against images, and helpdesk time when image posts are muted or refused.

**Not yet published.** A licence, price or meter specific to image matching.

## Scope

- **Who configures it:** verified admins, network admins and corporate communicators with the advanced moderation permission set themes in the Communications dashboard.
- **Who is affected:** anyone posting images in the network, storylines or communities a theme covers, except the accounts exempt from blocks.
- **Limit:** Viva Engage supports concurrent use of up to 30 themes at a time.
- **Platforms:** Web, per the roadmap item.
- **Clouds:** Worldwide (Standard Multi-Tenant), per the roadmap item.
- **Release phase:** Preview and General Availability, per the roadmap item, with no preview date given.
- **Prerequisite:** the theme moderation licence threshold, and AI Summarization left enabled, since theme moderation is built on it.

## Governance guidance

### Before rollout
- List the themes in Communications dashboard > Advanced moderation and note which use Auto-mute or Block new content, since those are the ones that would act on images.
- Decide with HR, legal and communications whether image matches should mute or block, or only appear in Detected conversations, for each theme.
- Check who holds the advanced moderation permission in the Viva Engage admin center under Setup & Configuration > Admin Roles.

### At rollout
- Test each blocking theme with sample images in a test community before leaving it to act network-wide.
- Watch Detected conversations for image matches on each theme in the first weeks; matched conversations drop out of the advanced moderation pages after 30 days.
- Tell community admins that posts with images may now be muted or refused, and where users raise a wrongful block.

### After rollout
- Narrow or reword themes that draw false matches on images, or switch them from blocking to auto-mute.
- Review AI Summarization access policies before relying on a network-wide shutdown: a tenant-wide AI Summarization disable policy stops processing except where a user or group enablement policy overrides it. Microsoft documents retroactive deletion of summarization history when disabling it for the tenant, but also documents user or group enablement policies as a way to prevent deletion of all summarization data.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Separate switch for matching images to themes</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no image-specific setting at the time of writing (December 2026); themes are the control.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a theme blocks new posts, comments and replies that match it</strong><br><small>Tenant</small><br><small class="controls__note">Theme moderation is disabled by default. Blocks don't apply to network admins, corporate communicators and designated leaders.</small></td><td data-label="Admin UI"><strong>Viva Engage</strong><br>Communications dashboard › Advanced moderation › Add theme › Block new content <a href="https://learn.microsoft.com/viva/engage/manage-security-and-compliance/manage-data-compliance" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a theme auto-mutes matching conversations</strong><br><small>Tenant</small><br><small class="controls__note">Muting removes the thread from the Home feed, storylines feed and email digests and doesn't notify users.</small></td><td data-label="Admin UI"><strong>Viva Engage</strong><br>Communications dashboard › Advanced moderation › Add theme › Auto-mute <a href="https://learn.microsoft.com/viva/engage/manage-security-and-compliance/manage-data-compliance" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a corporate communicator has the advanced moderation permission to create and manage themes</strong><br><small>User</small><br><small class="controls__note">Off by default. Verified Admins, Network Admins and Engage Admins can assign it.</small></td><td data-label="Admin UI"><strong>Viva Engage admin center</strong><br>Setup &amp; Configuration › Admin Roles <a href="https://learn.microsoft.com/viva/engage/lmc-keyword-monitoring-admin-article" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Viva Engage AI Summarization, which theme moderation is built on, processes threads</strong><br><small>Tenant</small><br><small class="controls__note">Engage admin. A tenant-wide disable stops processing except where a user or group enablement policy overrides it; Microsoft documents such a policy as a way to prevent deletion of all summarization data. Not image-only.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Manage feature access › Create a policy › app › feature › Access setting <a href="https://learn.microsoft.com/viva/control-access-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaEngage -FeatureId &lt;featureId from Get-VivaModuleFeature&gt; -Name &lt;policy name&gt; -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/viva/manage-access-policies" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Control over image matching rests on the themes themselves: Microsoft Learn documents no setting that turns image matching on or off separately from a theme at the time of writing (December 2026), and the roadmap item names none. The Microsoft Graph API for Viva Engage is documented for managing communities and roles, and lists no operation for moderation themes or the advanced moderation permission at the time of writing.

AI Summarization is the broadest control: Microsoft says it controls all AI data processing for the network. Feature access policies for it are managed by an Engage admin; changes generally take effect within 24 hours. Microsoft documents retroactive deletion of summarization history when disabling it for the tenant, but also documents user or group enablement policies as a way to prevent deletion of all summarization data. It is not a control over image matching alone. See [/concepts/viva-feature-access-management/](/concepts/viva-feature-access-management/) and [/concepts/content-moderation/](/concepts/content-moderation/).

## Open questions

- Will themes a tenant already runs start matching images automatically, or must each theme opt in? Watch Message center and the advanced moderation Learn page.
- Will a blocking theme stop a post on an image match alone, and what message will the poster see?
- Which images are analysed: inline images in posts, attachments, images in comments, or images shared from other apps?
- How are images processed and stored by AI Summarization, and are they covered by the same deletion when it is disabled?
- Will the preview have different licensing or exemptions from the General Availability release?

<!-- rationale
risk: Low. Theme moderation is disabled by default, so the change matters only where admins already run themes; there, a theme that mutes or blocks could start acting on images, and Microsoft has not stated whether that is automatic.
cost: Low. Image matching extends theme moderation, which already requires at least 50% of users to hold Viva Suite or Viva Employee Communications and Communities; a separate licence or meter for image matching is not yet published.
impact: Low. Moderators who configure themes see it first; posters notice only where a theme that blocks or mutes matches an image they share.
-->

<!-- verifier-findings (2026-12-28, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model; Cost and licensing; rationale: cost / licensing: The documented parent capability uses a Viva add-on entitlement rather than the base Microsoft 365 entitlement alone. | Found: Add Viva to your Microsoft 365 plan Contact your Microsoft representative to add Viva to your existing enterprise subscription. | Fix: Add https://www.microsoft.com/microsoft-viva/pricing to sources to support the add-on classification; retain the separately documented theme-moderation licence threshold. | Source: https://www.microsoft.com/microsoft-viva/pricing
- [supported, minor] controls[3].ui; Governance guidance: Before rollout; Governance controls / admin-path: Advanced moderation role permissions are managed in Viva Engage admin center > Setup & Configuration > Admin Roles. | Found: Go to the Viva Engage Admin Center. Open Setup & Configuration. Select Admin Roles. | Fix: Keep the dedicated roles guide's path. Add to the row note: 'The advanced moderation overview calls this area Admin role management; the dedicated roles guide labels it Admin Roles.' The differing wording is at https://learn.microsoft.com/viva/engage/manage-security-and-compliance/manage-data-compliance. | Source: https://learn.microsoft.com/viva/engage/lmc-keyword-monitoring-admin-article
-->
