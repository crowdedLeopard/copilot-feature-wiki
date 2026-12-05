---
title: "SharePoint: Copilot shows content previews beside chat and lets users fill in HTML forms it creates"
slug: "sharepoint-ai-input-widget-and-content-preview-in-copilot"
roadmapId: 574106
topic: "modern-work"
products: ["SharePoint"]
summary: "Copilot in SharePoint users will see saved and unsaved preview content beside the chat and can answer HTML forms Copilot creates. No feature-specific switch is documented; tell site owners and Copilot users what to expect."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "November CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Copilot in SharePoint requires an active Microsoft 365 Copilot licence, and Microsoft lists creating HTML files among the everyday capabilities included with it. Nothing specific to the preview pane or forms is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["copilot-in-sharepoint","sharepoint","m365-copilot","restricted-content-discovery","user-experience","copilot-credits"]
sources:
  - title: "SharePoint: AI input widget and content preview in Copilot"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=574106"
    kind: "roadmap"
  - title: "Get started with Copilot in SharePoint"
    url: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started"
    kind: "learn"
  - title: "Restrict discovery of SharePoint sites and content"
    url: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    kind: "learn"
  - title: "Assign or unassign licenses for users in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Assign Microsoft 365 licenses to user accounts with PowerShell"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["m365-copilot-copilot-in-sharepoint","sharepoint-html-pages","restricted-content-discovery","copilot-credits"]
controls:
  - governs: "Whether Copilot in SharePoint and AI actions appear on a given site"
    scope: "site"
    ui:
      surface: "SharePoint admin center"
      path: "Sites > Active sites > site > Settings > Restrict content from Microsoft Copilot"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    api:
      kind: "powershell"
      call: "Set-SPOSite -Identity <site-url> -RestrictContentOrgWideSearch $true"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    note: "Also limits the site's content in organisation-wide search and Microsoft Copilot responses. SharePoint administrators by default; needs Copilot licensing and SharePoint Advanced Management."
  - governs: "Which users hold the Microsoft 365 Copilot licence that Copilot in SharePoint requires"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Governs all of Copilot in SharePoint, not this feature alone. Requires at least License Administrator or User Administrator."
  - governs: "Tenant-wide switch for the preview area and HTML form interaction alone"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no feature-specific setting at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-10-08T23:04:12"
changes:
  - date: "2026-12-05"
    note: "New briefing: preview area beside chat and HTML form input in Copilot in SharePoint, with the site and licence controls that apply."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 49 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-05"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 49
  confirmed: 46
  unconfirmed: 2
  contradicted: 1
  attempts: 1
  hash: "132465cbde54e1335a4f7b3656f14a5d"
---

## What's changing

Copilot in SharePoint is getting a preview area beside the chat and a way for users to answer forms that Copilot builds. The roadmap item states that users "will be able to view saved and unsaved preview content side by side with chat" and "interact with created HTML forms and confirm responses to send to chat".

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. The roadmap does not say which content types the preview shows, where unsaved preview content is held, or what a form response contains once it is sent to chat. The surrounding product is documented: Microsoft lists creating HTML, Word, Excel or PowerPoint files among the everyday Copilot in SharePoint capabilities included with the Microsoft 365 Copilot licence.

The roadmap record lists the item as In development, targeted for November CY2026, for general availability on the web in the Worldwide (Standard Multi-Tenant) cloud. That target month has passed while the status still reads In development, so treat the date as a target that has slipped until Microsoft updates the record. The Copilot in SharePoint Learn page says general availability of the product began rolling out on September 30, 2026.

## Why it matters

This changes what users see in a tool many licensed users already have, rather than adding something an admin has to switch on. Microsoft has not stated whether the preview and forms arrive on by default. If they reach Copilot in SharePoint users without notice, expect questions about why a draft appears beside the chat before it is saved, and whether answering a form saves or sends anything beyond the chat.

The forms matter most for support. A form that Copilot generates and a user then fills in looks like a business form, but the roadmap describes its responses as going to the chat, not to a list or library. Plan to tell users that, and to check it once the feature lands, before anyone builds a process around these forms. The HTML that Copilot creates is the same material as [HTML pages in SharePoint](/features/sharepoint-html-pages/), so the governance questions raised there carry over.

## Risk assessment

**Data exposure**
- No new data source is described: the roadmap covers displaying content Copilot has produced and taking form input inside the chat. Where Restricted Content Discovery is on for a site, Copilot in SharePoint and AI actions do not appear on that site, so the preview and forms do not reach it either.
- Unsaved preview content: Microsoft has not said where it is held before a user saves it, or whether it is kept after the chat ends.

**Security & identity**
- No change described: the roadmap names no new sign-in, connection or permission. Copilot in SharePoint is available to users with an active Microsoft 365 Copilot licence.

**Autonomy & actions**
- Users "confirm responses to send to chat", so form input goes to Copilot only after the user confirms. The roadmap does not say whether a form response can lead Copilot to save, share or send content without a further step.

**Change & support**
- Users may mistake an unsaved preview for a saved file, or a Copilot-made form for one that stores answers. Brief helpdesk and site owners before the feature appears.

## Cost and licensing

**Licence.** The Get started with Copilot in SharePoint page says users must have an active Microsoft 365 Copilot licence, and that everyday Copilot in SharePoint capabilities are included with it at no extra cost. Its table of included capabilities lists creating HTML, Word, Excel or PowerPoint files.

**Meter.** The same page says advanced work requires usage-based billing and consumes Copilot Credits, through a spending policy in the Microsoft 365 admin center, and that users with Copilot Credits are asked to confirm before moving into advanced work that spends them. Whether viewing previews or answering forms ever counts as advanced work is not yet published. See [Copilot Credits](/concepts/copilot-credits/) and [spending policies](/concepts/spending-policies/) for the meter.

**Indirect costs.** Admin and helpdesk time to brief users and site owners.

## Scope

- **Users:** users of Copilot in SharePoint, which requires an active Microsoft 365 Copilot licence.
- **Platform:** Web, per the roadmap record.
- **Clouds:** Worldwide (Standard Multi-Tenant) on the roadmap record. The Copilot in SharePoint Learn page says GCC, GCC High, DoD, Office 365 air-gapped cloud environments and Microsoft 365 operated by 21Vianet don't currently support Copilot in SharePoint.
- **Release phase:** General Availability, targeted for November CY2026; status In development.
- **Site exclusions:** sites with Restricted Content Discovery turned on, where Copilot in SharePoint does not appear.
- **Rollout mechanics and default:** not stated.

## Governance guidance

### Before rollout
- Check which users hold a Microsoft 365 Copilot licence (Microsoft 365 admin center > Users > Active users), since they are the users who will see the change.
- List the sites that have Restrict content from Microsoft Copilot turned on in the SharePoint admin center, so you know where Copilot in SharePoint, and with it this feature, does not appear.
- Prepare a short note for Copilot in SharePoint users explaining that a preview beside the chat may be unsaved, and that form answers are sent to the chat.

### At rollout
- Test the preview and a Copilot-generated HTML form on a test site, and record where unsaved previews and form responses end up.
- Tell site owners that Site AI settings (Settings > Site AI on the site) let them hide the Copilot button from site visitors.
- Watch Message center for a post on this roadmap item giving the rollout window and default.

### After rollout
- Review helpdesk tickets about lost drafts or form answers that were not stored, and update the user note.
- Turn on Restrict content from Microsoft Copilot for any site where Copilot in SharePoint should not appear while its permissions are reviewed.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot in SharePoint and AI actions appear on a given site</strong><br><small>Site</small><br><small class="controls__note">Also limits the site's content in organisation-wide search and Microsoft Copilot responses. SharePoint administrators by default; needs Copilot licensing and SharePoint Advanced Management.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Sites › Active sites › site › Settings › Restrict content from Microsoft Copilot <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site-url&gt; -RestrictContentOrgWideSearch $true</code> <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users hold the Microsoft 365 Copilot licence that Copilot in SharePoint requires</strong><br><small>User</small><br><small class="controls__note">Governs all of Copilot in SharePoint, not this feature alone. Requires at least License Administrator or User Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch for the preview area and HTML form interaction alone</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no feature-specific setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns the preview area or HTML form interaction on or off separately from Copilot in SharePoint at the time of writing (December 2026). The controls that apply are the ones for Copilot in SharePoint as a whole. The PowerShell `KnowledgeAgentScope` settings used during the preview were honoured until November 1, 2026; after that date Microsoft says to manage availability with Site AI settings and Restricted Content Discovery.

Restricted Content Discovery is a site-level setting that also limits the site's content in organisation-wide search and Microsoft Copilot responses, so it is a broader switch than this feature needs. By default only SharePoint administrators can manage it, and the tenant must be licensed for Copilot with SharePoint Advanced Management available. Site AI settings are managed by site owners on each site; the option hides the Copilot button on site pages for site visitors only. Assigning licences needs at least the License Administrator or User Administrator role.

## Open questions

- Does the preview and form experience arrive on by default for every Copilot in SharePoint user, or behind a setting? Watch Message center for a post on roadmap item 574106.
- Where is unsaved preview content held, and is it kept after the chat session ends?
- When a user confirms a form response, is it stored anywhere other than the chat, and can it trigger Copilot to act on content?
- Can viewing previews or answering forms ever count as advanced work that consumes Copilot Credits?
- With the November CY2026 target passed and the status still In development, when will the roadmap record be updated?

<!-- rationale
risk: Low. The roadmap describes a change to how Copilot in SharePoint displays content and takes input, not new data access, and existing site-level controls for Copilot in SharePoint still apply.
cost: Low. Copilot in SharePoint needs a Microsoft 365 Copilot licence, and creating HTML files is listed as included with it; whether this feature ever draws Copilot Credits is not yet published, so the known cost is user communication.
impact: Medium. Users with a Microsoft 365 Copilot licence who use Copilot in SharePoint on the web notice a changed chat layout and new form input; other users and admins see nothing new.
-->

<!-- verifier-findings (2026-12-05, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Why it matters: first paragraph / default: This new experience is not something an administrator has to switch on. | Found: Searched: SharePoint Copilot AI input widget saved unsaved content preview side by side chat HTML forms default rollout enable disable; "Copilot in SharePoint" "preview" "default". Read roadmap and Get started; neither establishes this feature's arrival or enablement conditions. | Fix: Replace the first sentence of Why it matters with: "The roadmap describes a change to what Copilot in SharePoint users see in chat; Microsoft has not stated what happens on arrival if administrators take no action." Keep defaultState as unknown.
- [unsupported, major] Why it matters: final sentence / behaviour: The HTML generated for this experience is the same material as the separately linked HTML pages in SharePoint. | Found: Searched: SharePoint Copilot generated HTML files HTML pages interactive forms governance; "SharePoint" "HTML" "Copilot" "pages" HTML files. Read Get started and returned page-model and structured-document-generation excerpts; none equates this feature's forms with the linked HTML-page feature. | Fix: Remove the final sentence of Why it matters: "The HTML that Copilot creates is the same material as [HTML pages in SharePoint](/features/sharepoint-html-pages/), so the governance questions raised there carry over."
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing / date: The Copilot in SharePoint Learn page gives September 30, 2026 as the start of product general-availability rollout. | Found: Copilot in SharePoint is currently in public preview. General availability begins rolling out on September 30, 2026. Capabilities might appear in your tenant after that date as the rollout progresses. | Fix: Replace the final sentence of What's changing with: "The Copilot in SharePoint Learn page still labels the product public preview, while saying general availability begins rolling out on September 30, 2026 and capabilities may appear later as rollout progresses." | Source: https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started
- [contradicted, minor] Governance guidance: At rollout; controls / consistency: The checklist recommends the Site AI visitor-button control, but that control has no row in the table. | Found: Tell site owners that Site AI settings (Settings > Site AI on the site) let them hide the Copilot button from site visitors. | The table contains only Restricted Content Discovery, licence assignment, and an absent feature-specific tenant switch. | Fix: Remove the At rollout checklist bullet that tells site owners to use Site AI settings. The existing explanatory Site AI text in Governance controls can remain; no new control row is required by this correction.
-->
