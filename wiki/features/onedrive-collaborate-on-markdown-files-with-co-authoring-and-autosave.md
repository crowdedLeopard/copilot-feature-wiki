---
title: "OneDrive and SharePoint: co-authoring and autosave for Markdown files on the web"
slug: "onedrive-collaborate-on-markdown-files-with-co-authoring-and-autosave"
roadmapId: 565906
topic: "modern-work"
products: ["OneDrive","SharePoint"]
summary: "Microsoft plans real-time co-authoring and autosave for Markdown (.md) files in OneDrive and SharePoint on the web. No admin switch for it is documented; tell Markdown users and check sharing and version history limits."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "August CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "The OneDrive service description says OneDrive is included in Microsoft 365 and Office 365 plans and in SharePoint plans, and lists web features in every plan type. Nothing specific to Markdown co-authoring is published."
audiences: ["m365-admin","service-owner","end-user","change-adoption"]
tags: ["onedrive","sharepoint","markdown","co-authoring","version-history","sharing"]
sources:
  - title: "OneDrive: Collaborate on Markdown files with co-authoring and autosave"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=565906"
    kind: "roadmap"
  - title: "OneDrive Just Got a Major Upgrade: New Copilot Capabilities, Simpler Sharing, and Smarter Photos"
    url: "https://techcommunity.microsoft.com/blog/onedriveblog/onedrive-just-got-a-major-upgrade-new-copilot-capabilities-simpler-sharing-and-s/4565995"
    kind: "blog"
  - title: "Introducing Markdown support in SharePoint and OneDrive"
    url: "https://techcommunity.microsoft.com/blog/onedriveblog/introducing-markdown-support-in-sharepoint-and-onedrive/4512174"
    kind: "blog"
  - title: "OneDrive service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/onedrive-for-business-service-description"
    kind: "learn"
  - title: "Manage sharing settings for SharePoint and OneDrive in Microsoft 365"
    url: "https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off"
    kind: "learn"
  - title: "Set default organization version limits for new document libraries and OneDrive accounts"
    url: "https://learn.microsoft.com/sharepoint/set-default-org-version-limits"
    kind: "learn"
  - title: "Tutorial: Manage version history limits for a site, library, or OneDrive account"
    url: "https://learn.microsoft.com/sharepoint/tutorial-manage-version-limits"
    kind: "learn"
  - title: "Set-SPOTenant"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    kind: "learn"
  - title: "Enable co-authoring for files encrypted with sensitivity labels"
    url: "https://learn.microsoft.com/purview/sensitivity-labels-coauthoring"
    kind: "learn"
videos: []
related: ["guest-access","onedrive-anchored-comments-in-the-pdf-viewer"]
controls:
  - governs: "Tenant-wide switch for Markdown co-authoring and autosave"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin setting or PowerShell parameter for Markdown files at the time of writing (December 2026)."
  - governs: "Organisation-level external sharing level for SharePoint and OneDrive, including shared Markdown files"
    scope: "tenant"
    ui:
      surface: "SharePoint admin center"
      path: "Policies > Sharing > External sharing"
      docs: "https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off"
    api:
      kind: "powershell"
      call: "Set-SPOTenant -SharingCapability ExistingExternalUserSharingOnly"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    note: "Existing control over all SharePoint and OneDrive files, not Markdown alone. SharePoint Administrator. Other values: Disabled, ExternalUserSharingOnly, ExternalUserAndGuestSharing."
  - governs: "Version history limits for new document libraries and OneDrive accounts"
    scope: "tenant"
    ui:
      surface: "SharePoint admin center"
      path: "Settings > Version history limits"
      docs: "https://learn.microsoft.com/sharepoint/set-default-org-version-limits"
    api:
      kind: "powershell"
      call: "Set-SPOTenant -EnableAutoExpirationVersionTrim $true"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    note: "Existing control over all file versions in new libraries, not Markdown alone. Global or SharePoint Administrator. $false with MajorVersionLimit and ExpireVersionsAfterDays sets manual limits."
confidence: "medium"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2026-06-12T22:00:47"
changes:
  - date: "2026-12-09"
    note: "First briefing for this item: adds Microsoft's October 2026 announcement of Markdown co-authoring and the existing sharing and version history controls that apply to Markdown files."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 58 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 60 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 61 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 61
  confirmed: 61
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "323c83063c470480d473f858cf0ca118"
---

## What's changing

Microsoft plans to add co-authoring and autosave to Markdown (.md) files in OneDrive and SharePoint on the web, so that several people can edit the same Markdown file together with their changes saved automatically. The roadmap item says this reduces the risk of lost work and removes the need to manage versions by hand.

The change builds on the Markdown viewer and editor that Microsoft announced in April 2026 as rolling out to general availability, which lets users create, view and edit .md files directly in SharePoint and OneDrive. In an October 2026 blog post Microsoft presented Markdown collaboration as new: a rich-text editing experience that preserves the native .md file underneath, with anchored comments, live presence, real-time coauthoring and autosave. Microsoft Learn does not describe this feature yet, so what follows about its behaviour comes from the roadmap item and these two posts. Microsoft has not stated whether it reaches every user on arrival or waits for an administrator.

The roadmap item is In development, with a target of August CY2026, for General Availability on the web in the Worldwide (Standard Multi-Tenant) cloud. That target has passed, and the record was last modified in June 2026, while the October post describes the capability as new. Watch the roadmap item and Message center for a rollout date.

## Why it matters

Markdown files in SharePoint and OneDrive can carry working content, not just notes. Microsoft's April 2026 post says AI in SharePoint keeps its group memory in .md files in an Agents Assets library and uses the Markdown editor to show team members what it remembers. Co-authoring and autosave make those files, and any shared documentation kept as Markdown, easier for several people to change at once. Expect more people to edit shared Markdown in the browser rather than through local synced copies.

Microsoft has not stated what happens on arrival, or whether an administrator can hold the change back. No source describes a new licence, sharing route or storage location, so the work for administrators is mainly communication, a check of who can be given access to shared files, and a look at version history limits where Markdown is edited heavily.

## Risk assessment

**Data exposure**
- No new data access is described: co-authoring works on .md files already stored in OneDrive and SharePoint. The organisation-level external sharing level (row 2) decides whether people outside the organisation can be given access to those files at all.

**Security & identity**
- No change described: the roadmap item and Microsoft's posts name no new sign-in, app consent or permission model. How sensitivity labels and label encryption behave on a co-authored Markdown file is an open question.

**Autonomy & actions**
- With changes saved automatically, there is no separate step at which an editor decides a change is ready. Where a library holds .md files that AI in SharePoint uses as memory or skills, confirm when autosaved edits by several people reach the AI before opening those files to group editing.

**Change & support**
- Users who edited Markdown alone will see colleagues' edits appear in the same file. Microsoft's April post says the files come with built-in versioning, so point users to version history to recover earlier text; the organisation's version history limits (row 3) decide how many versions new libraries and OneDrive accounts keep.

## Cost and licensing

**Licence.** The feature belongs to OneDrive and SharePoint on the web. Microsoft's [OneDrive service description](https://learn.microsoft.com/office365/servicedescriptions/onedrive-for-business-service-description) says OneDrive is included in Microsoft 365 and Office 365 plans, in SharePoint plans, and as a standalone plan, and lists web features as available in every plan type it covers. Nothing specific to Markdown co-authoring is published.

**Meter and caps.** The roadmap item and Microsoft's posts describe no charge or meter for this feature, and none is documented at the time of writing (December 2026).

**Indirect costs.** Admin time to communicate the change and answer support questions. Whether autosave adds versions, and so storage, in libraries where Markdown is edited heavily is not yet documented.

**Not yet published.** Any licensing statement specific to Markdown co-authoring and autosave.

## Scope

- **Products and surface:** OneDrive and SharePoint, on the web, as the roadmap item lists them.
- **Cloud:** Worldwide (Standard Multi-Tenant) is the cloud listed on the roadmap item.
- **Release phase and status:** General Availability, target August CY2026; status In development.
- **Users:** people who edit Markdown files in OneDrive and SharePoint on the web, per the roadmap's description. No licence or role specific to this feature is published.
- **Configuration roles:** SharePoint Administrator for the organisation's sharing settings; Global and SharePoint Administrators for organisation-level version history limits.

## Governance guidance

### Before rollout
- Identify the teams that keep Markdown in SharePoint and OneDrive, including site owners using AI in SharePoint memory and skills, and tell them that several people will be able to edit the same file at once with changes saved automatically.
- Check the organisation-level external sharing level (SharePoint admin center > Policies > Sharing) so you know who outside the organisation can be given access to shared Markdown files.
- Check the organisation's version history limits (SharePoint admin center > Settings > Version history limits) and decide whether automatic or manual limits suit libraries where Markdown is edited heavily.

### At rollout
- Watch Message center and the roadmap item for a rollout date, since the August CY2026 target has passed and the record still shows In development.
- Test co-authoring on a Markdown file in a test site with two accounts, including how earlier text is restored from version history.
- Brief the help desk on users seeing colleagues' edits appear in a Markdown file they have open.

### After rollout
- Ask owners of sites that use AI in SharePoint whether group editing of their Markdown memory and skills files behaved as expected.
- Review version history limits again for libraries where Markdown files gather many versions.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch for Markdown co-authoring and autosave</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin setting or PowerShell parameter for Markdown files at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Organisation-level external sharing level for SharePoint and OneDrive, including shared Markdown files</strong><br><small>Tenant</small><br><small class="controls__note">Existing control over all SharePoint and OneDrive files, not Markdown alone. SharePoint Administrator. Other values: Disabled, ExternalUserSharingOnly, ExternalUserAndGuestSharing.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Policies › Sharing › External sharing <a href="https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -SharingCapability ExistingExternalUserSharingOnly</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Version history limits for new document libraries and OneDrive accounts</strong><br><small>Tenant</small><br><small class="controls__note">Existing control over all file versions in new libraries, not Markdown alone. Global or SharePoint Administrator. $false with MajorVersionLimit and ExpireVersionsAfterDays sets manual limits.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Settings › Version history limits <a href="https://learn.microsoft.com/sharepoint/set-default-org-version-limits" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -EnableAutoExpirationVersionTrim $true</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- Microsoft Learn documents no switch that turns Markdown co-authoring or autosave on or off at the time of writing (December 2026), and the Set-SPOTenant reference lists no Markdown parameter. The sharing and version history rows are existing controls over all files in SharePoint and OneDrive, not over Markdown alone.
- Organisation-level sharing is changed by a SharePoint Administrator. Each site has its own sharing setting at the same level as the organisation or more restrictive, and the OneDrive setting can be more restrictive than the SharePoint setting but not more permissive.
- Organisation-level version history limits apply to new document libraries and OneDrive accounts. Existing libraries on a site are updated with Set-SPOSite and its ApplyToExistingDocumentLibraries parameter.
- The Microsoft Purview setting that enables co-authoring for files encrypted with sensitivity labels is described for Office desktop apps; its page does not mention Markdown files.

## Open questions

- Will Markdown co-authoring and autosave reach all users on arrival, and will there be a tenant or site setting to hold them back? Watch Message center and the roadmap item.
- Does autosave create a new version for each save of a Markdown file, and how does that count against version history limits?
- Can guests with edit access co-author Markdown files on the same terms as internal users?
- How do sensitivity labels and label encryption apply to Markdown files that several people edit at once?
- When several people edit a Markdown file that AI in SharePoint uses as memory or a skill, when does the change take effect for the AI?

<!-- rationale
risk: Low. The roadmap describes editing .md files already stored in OneDrive and SharePoint; no source describes a new sharing route, app or storage location.
cost: Low. OneDrive is included in Microsoft 365 and Office 365 plans and in SharePoint plans; no licence or meter specific to this feature is published, so the known cost is admin and support time.
impact: Medium. Noticed by the teams that edit Markdown files in OneDrive and SharePoint on the web, such as authors of documentation and AI in SharePoint skills, rather than by most users.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Autonomy & actions; Governance guidance; rationale: impact / behaviour: SharePoint site skills can be Markdown files that site owners and authorized members manage. | Found: Site skills are Markdown (.md) files stored in the site's Agent Assets library under `/Agent Assets/Skills/<skill-name>/SKILL.md`. The site admin owns and manages these skills. | Fix: Add https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-skills to sources for the statements about Markdown site skill files. | Source: https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-skills#where-skills-are-stored
- [supported, minor] Risk assessment: Change & support; Governance guidance: At rollout / behaviour: Users can restore earlier file content through version history. | Found: An item or file's version history lets a user see or restore to a previous version, helpful for undoing unintended changes | Fix: Add https://learn.microsoft.com/sharepoint/version-overview to sources to support restoring earlier text through version history. | Source: https://learn.microsoft.com/sharepoint/version-overview
- [supported, minor] controls[1].ui; Governance controls table; Governance guidance: Before rollout / admin-path: Organization external sharing is under SharePoint admin center > Policies > Sharing > External sharing. | Found: In the SharePoint admin center, expand Policies, and then select Sharing. Under External sharing, set your sharing level for SharePoint and OneDrive. | Fix: Keep controls[1].ui and its rendered table path unchanged. In Governance guidance > Before rollout, replace 'SharePoint admin center > Policies > Sharing' with 'SharePoint admin center > Policies > Sharing > External sharing'. | Source: https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off
- [supported, minor] controls[2].ui; Governance controls table; Governance guidance: Before rollout / admin-path: Organization version-history settings are at SharePoint admin center > Settings > Version history limits. | Found: Go to Settings in the SharePoint admin center Select Version History limits. Select Automatically. | Fix: For the automatic-limits configuration matching the command, change controls[2].ui.path and the corresponding rendered table path to 'Settings > Version history limits > Automatically'. Keep 'Settings > Version history limits' in guidance that only asks readers to review limits. | Source: https://learn.microsoft.com/sharepoint/set-default-org-version-limits
-->
