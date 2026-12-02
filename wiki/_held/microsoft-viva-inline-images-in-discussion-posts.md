---
title: "Viva Engage: inline images in the body of discussion posts"
slug: "microsoft-viva-inline-images-in-discussion-posts"
roadmapId: 581740
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Viva Engage on the web will let users place images inside the text of a discussion post instead of only as attachments. No admin action is announced; check the File uploads setting and tell community managers."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "January CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Users on a bundled Microsoft 365 plan such as Microsoft 365 Enterprise receive a Viva Engage Core licence, and discussions are listed for Small Business, Enterprise and Education plans. Nothing specific to inline images is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["viva-engage","file-upload","sharepoint","onedrive","content-moderation"]
sources:
  - title: "Microsoft 365 Roadmap: Microsoft Viva: Inline images in discussion posts"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=581740"
    kind: "roadmap"
  - title: "Configure conversation settings for the Viva Engage network"
    url: "https://learn.microsoft.com/viva/engage/configure-your-viva-engage-network/engage-conversation-settings"
    kind: "learn"
  - title: "Configure the Viva Engage tenant"
    url: "https://learn.microsoft.com/viva/engage/configure-your-viva-engage-network/configure-viva-engage"
    kind: "learn"
  - title: "Viva Engage file storage overview"
    url: "https://learn.microsoft.com/viva/engage/get-started-with-viva-engage/file-storage"
    kind: "learn"
  - title: "Viva Engage setup requirements"
    url: "https://learn.microsoft.com/viva/engage/setup"
    kind: "learn"
  - title: "Microsoft Viva service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-viva-service-description"
    kind: "learn"
  - title: "Viva Engage service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/viva-engage-service-description/viva-engage-service-description"
    kind: "learn"
  - title: "Microsoft Viva Engage Features service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-viva-engage-features"
    kind: "learn"
  - title: "Use the Microsoft Graph API to work with Viva Engage"
    url: "https://learn.microsoft.com/graph/api/resources/engagement-api-overview?view=graph-rest-1.0"
    kind: "learn"
  - title: "Manage Viva Engage Core user licenses in Microsoft 365"
    url: "https://learn.microsoft.com/viva/engage/manage-engage-licenses-microsoft-365"
    kind: "learn"
videos: []
related: ["microsoft-viva-new-post-creation-experience-in-viva-enage","microsoft-viva-engage-improved-shared-messages-end-user-experience","microsoft-viva-advanced-moderation-access-control-for-corporate-communicators"]
controls:
  - governs: "Which files, images and videos users can attach to Engage posts and replies"
    scope: "tenant"
    ui:
      surface: "Viva Engage admin center"
      path: "Setup and configuration > Tenant settings > Conversation settings > File uploads"
      docs: "https://learn.microsoft.com/viva/engage/configure-your-viva-engage-network/engage-conversation-settings"
    api: null
    note: "Requires Engage administrator. Documented for attachments; Microsoft has not said whether inline images follow it."
  - governs: "Tenant-wide switch for inline images in discussion posts"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting specific to inline images at the time of writing (December 2026)."
  - governs: "Whether users can report conversations and comments to admins"
    scope: "tenant"
    ui:
      surface: "Viva Engage admin center"
      path: "Setup and configuration > Tenant settings > Conversation settings > Report conversations"
      docs: "https://learn.microsoft.com/viva/engage/configure-your-viva-engage-network/engage-conversation-settings"
    api: null
    note: "Off by default. Requires Engage administrator."
confidence: "low"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2026-12-01T23:59:32"
changes:
  - date: "2026-12-02"
    note: "New briefing: inline images in Viva Engage discussion posts, with the File uploads and Report conversations settings that apply today."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 48 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-02"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 48
  confirmed: 42
  unconfirmed: 1
  contradicted: 5
  attempts: 1
  hash: "bb7a4aec9aa9d6e8b249d8f8d667d5bd"
---

## What's changing

Viva Engage will let users insert images directly within the body of a discussion post, alongside the text, rather than having images appear only as attachments at the bottom of the post. Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description.

Today the Engage post editor already offers options for attaching files, images, videos, GIFs, topics and rich text, according to the [Viva Engage features service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-viva-engage-features). The roadmap item describes a change to where an image sits in a post, not a new kind of content.

The roadmap item is **In development**, targeted for **January CY2027**, release phase General Availability, on the Web platform, for the Worldwide (Standard Multi-Tenant) cloud. Microsoft has not stated whether the option is on for everyone on arrival or whether an administrator setting governs it.

## Why it matters

Images placed in the flow of a post make screenshots and photos more prominent to every reader of the conversation, which raises the stakes of a careless screenshot in a large community. The exposure is similar to today's image attachments, so the useful work is confirming that the controls you rely on for attachments also cover inline images.

Microsoft has not stated what happens on arrival. No source says existing posts or attachments change. The open point for service owners is whether the tenant's **File uploads** setting, which today decides whether users can attach images at all, also applies to images inserted in the post body, and where those images are stored.

## Risk assessment

**Data exposure**
- Inline images reach the post's existing audience, such as a community or a storyline. Attachments to community posts are stored in the community's SharePoint library and storyline attachments in the author's OneDrive; Microsoft has not documented where inline images are stored.
- Where an organisation relies on SharePoint eDiscovery and data loss protection for Engage attachments, confirm that inline images land in the same library before relying on those controls for them.

**Security & identity**
- No change documented: the roadmap item describes no new identity, sign-in or permission behaviour. Uploaded attachments are automatically checked for viruses; whether that applies to inline images is not documented.

**Autonomy & actions**
- No change: images are added by a person writing a post; nothing acts on its own.

**Change & support**
- Expect questions from community managers about image layout and from users whose tenant restricts uploads, if the composer shows an image option that the **File uploads** setting then blocks or does not block.

## Cost and licensing

**Licence.** Microsoft states that users assigned a bundled Microsoft 365 subscription plan, such as Microsoft 365 Enterprise, receive a Viva Engage Core licence ([Manage Viva Engage Core user licenses](https://learn.microsoft.com/viva/engage/manage-engage-licenses-microsoft-365)). The [Microsoft Viva service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-viva-service-description) states that Viva Engage is available to all Microsoft 365 or Office 365 enterprise and frontline plan users, and the [Viva Engage service description](https://learn.microsoft.com/office365/servicedescriptions/viva-engage-service-description/viva-engage-service-description) lists discussions for Small Business, Enterprise and Education plans. Inline images are part of discussion posts; no licence specific to them is published.

**Meter.** Microsoft documents no meter for this feature.

**Indirect costs.** Admin time to check conversation settings, and communication to community managers. Attachments consume SharePoint or OneDrive storage where they are stored; the storage location of inline images is not yet documented.

## Scope

- **Users:** Viva Engage users posting discussions on the web; the roadmap item lists Web as the platform.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the roadmap item lists.
- **Roles:** changing conversation settings in the Viva Engage admin center requires Engage administrator privileges.
- **Status:** In development, General Availability targeted for January CY2027.
- **Prerequisites:** none published for this feature beyond access to Viva Engage.

## Governance guidance

### Before rollout
- Check the **File uploads** option under conversation settings in the Viva Engage admin center, and note whether it is set to allow all files, images and videos only, or no uploads.
- Decide whether the **Report conversations** setting should be on so users can flag posts that break your usage policy.
- Brief community managers and corporate communicators that images may appear within post text once the feature arrives.

### At rollout
- Test in a pilot community whether an inline image respects the **File uploads** setting your tenant uses.
- Check where an inline image in a community post is saved, by looking in the community's SharePoint library under Documents > Apps > Viva Engage.

### After rollout
- Review reported conversations for misuse of images if **Report conversations** is on.
- Watch Message center and the conversation settings page for a setting specific to inline images.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which files, images and videos users can attach to Engage posts and replies</strong><br><small>Tenant</small><br><small class="controls__note">Requires Engage administrator. Documented for attachments; Microsoft has not said whether inline images follow it.</small></td><td data-label="Admin UI"><strong>Viva Engage admin center</strong><br>Setup and configuration › Tenant settings › Conversation settings › File uploads <a href="https://learn.microsoft.com/viva/engage/configure-your-viva-engage-network/engage-conversation-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch for inline images in discussion posts</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting specific to inline images at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users can report conversations and comments to admins</strong><br><small>Tenant</small><br><small class="controls__note">Off by default. Requires Engage administrator.</small></td><td data-label="Admin UI"><strong>Viva Engage admin center</strong><br>Setup and configuration › Tenant settings › Conversation settings › Report conversations <a href="https://learn.microsoft.com/viva/engage/configure-your-viva-engage-network/engage-conversation-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The **File uploads** and **Report conversations** settings are tenant-wide and require Engage administrator privileges. The **File uploads** setting is documented for attachments in the Engage posting experience; it does not affect uploads in a community's **Files** tab, and disabling uploads does not affect files already uploaded. Microsoft's file storage page states that policies in SharePoint's document libraries take precedence over settings for files, images and videos in Viva Engage. The Microsoft Graph Viva Engage API documents operations for communities and roles, and no operation for these conversation settings, at the time of writing (December 2026).

## Open questions

- Does the **File uploads** setting, set to **Disable uploads**, also stop users inserting images in the body of a post? Watch the conversation settings page on Microsoft Learn.
- Where are inline images stored: the community's SharePoint library and the author's OneDrive, as for attachments, or elsewhere? Watch the Viva Engage file storage page.
- Are inline images covered by the same eDiscovery and data loss protection as attachments?
- Will inline images display in the Viva Engage app in Teams and on mobile, given that the roadmap item lists Web only?
- Will Microsoft send a Message center post with a rollout window and default state?

<!-- rationale
risk: Low. Users can already attach images to Engage posts; this changes where an image sits in the post, and the post reaches the same audience as before.
cost: Low. Discussions are part of Viva Engage, which Microsoft lists as available to Microsoft 365 and Office 365 enterprise and frontline plan users; the known cost is admin time and user communication.
impact: Medium. People who write and read discussion posts in Viva Engage on the web will see images within post text; community managers and moderators notice first.
-->

<!-- verifier-findings (2026-12-02, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[0].ui; Governance controls table / admin-path: File uploads is reached through Setup and configuration > Tenant settings > Conversation settings > File uploads. | Found: In the Tenant settings page, under Conversation settings, select Edit. ... In the Conversation settings page, enable the Report conversations toggle. | Fix: Insert the required Edit selection: 'Setup and configuration > Tenant settings > Conversation settings > Edit > File uploads' in controls[0].ui.path and the rendered table. Add https://learn.microsoft.com/viva/engage/report-conversation-overview to sources for the route into Conversation settings; keep the existing docs link for File uploads. | Source: https://learn.microsoft.com/viva/engage/report-conversation-overview
- [contradicted, blocker] controls[2].ui; Governance controls table / admin-path: Report conversations is reached through Setup and configuration > Tenant settings > Conversation settings > Report conversations. | Found: In the Tenant settings page, under Conversation settings, select Edit. ... In the Conversation settings page, enable the Report conversations toggle. | Fix: Replace the path in controls[2].ui.path and the table with 'Setup and configuration > Tenant settings > Conversation settings > Edit > Report conversations'. Add https://learn.microsoft.com/viva/engage/report-conversation-overview to sources; the existing docs page still documents the control itself. | Source: https://learn.microsoft.com/viva/engage/report-conversation-overview
- [contradicted, blocker] Risk assessment: Data exposure; Open questions / behaviour: Community post attachments are stored in the community's SharePoint library without qualification. | Found: Exception: A single Microsoft 365 tenant that owns multiple Viva Engage networks stores file attachments directly in Viva Engage cloud storage. | Fix: Qualify the community-storage statement: 'Community post attachments are normally stored in the community's SharePoint library; a Microsoft 365 tenant with multiple Viva Engage networks stores file attachments directly in Viva Engage cloud storage.' Apply the same qualification to the attachment-storage premise in Open questions. | Source: https://learn.microsoft.com/viva/engage/get-started-with-viva-engage/file-storage
- [contradicted, blocker] Risk assessment: Data exposure; Open questions / behaviour: Storyline attachments are stored in the author's OneDrive without qualification. | Found: Storyline posts use a hidden library to store files on the creator's OneDrive. Exception: A single Microsoft 365 tenant that owns multiple Viva Engage networks stores file attachments directly in Viva Engage cloud storage. | Fix: Qualify the storyline-storage statement: 'Storyline attachments are normally stored in a hidden library in the author's OneDrive; Microsoft documents an exception for tenants with multiple Viva Engage networks, which store file attachments in Viva Engage cloud storage.' Retain that exception wherever the attachment-storage premise is repeated. | Source: https://learn.microsoft.com/viva/engage/get-started-with-viva-engage/file-storage
- [unsupported, major] Risk assessment: Data exposure; rationale: risk / behaviour: Inline images reach the same existing community or storyline audience as the post. | Found: Searched: Viva Engage "inline images" "audience"; opened Engage Features, conversation settings and file storage, and read the roadmap. These describe post destinations or image placement but do not state inline-image access boundaries. | Fix: Remove 'Inline images reach the post's existing audience, such as a community or a storyline.' Replace the risk rationale with 'Low. Users can already attach images to Engage posts; the roadmap describes a change to image placement within a post.'
- [contradicted, blocker] Governance guidance: At rollout / admin-path: The community attachment folder to inspect is Documents > Apps > Viva Engage. | Found: For communities residing in Yammer before it became Viva Engage, folders that store attachments to community posts are labeled Yammer instead of Viva Engage. | Fix: Replace the inspection bullet with 'For a community whose attachments are stored in SharePoint, check whether an inline image is saved under Documents > Apps > Viva Engage; for communities that predate the change from Yammer, the attachment folder is named Yammer instead of Viva Engage.' | Source: https://learn.microsoft.com/viva/engage/get-started-with-viva-engage/file-storage
-->
