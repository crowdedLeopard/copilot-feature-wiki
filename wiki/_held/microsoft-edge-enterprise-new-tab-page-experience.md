---
title: "Microsoft Edge: modern Enterprise new tab page for Edge for Business"
slug: "microsoft-edge-enterprise-new-tab-page-experience"
roadmapId: 536577
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "Edge for Business is getting a redesigned Enterprise new tab page as a controlled feature rollout. Microsoft has described nothing beyond 'a modern experience', so check your new tab page policies and tell the service desk before it arrives."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "November CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "high"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "unknown"
  notes: "Not yet published for the new experience. Edge release notes describe the current Work feed on the new tab page as available to Work Feed-eligible commercial users with a Microsoft 365 subscription."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["microsoft-edge","edge-for-business","user-experience","group-policy","m365-admin-center"]
sources:
  - title: "Microsoft 365 Roadmap 536577"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=536577"
    kind: "roadmap"
  - title: "Microsoft Edge Enterprise new tab page"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-enterprise-ntp"
    kind: "learn"
  - title: "Archived release notes for Microsoft Edge Stable Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-archive-stable-channel"
    kind: "learn"
  - title: "Release notes for Microsoft Edge Beta Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-beta-channel"
    kind: "learn"
  - title: "Archived release notes for Microsoft Edge Beta Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-archive-beta-channel"
    kind: "learn"
  - title: "Manage Industry news"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/manage-industry-news"
    kind: "learn"
  - title: "Configure the Copilot new tab page"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-management-configure-the-copilot-new-tab-page"
    kind: "learn"
  - title: "Whether Microsoft content is displayed on the Edge new tab page (Group Policy (Administrative Templates))"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/newtabpagecontentenabled"
    kind: "learn"
  - title: "Which page opens when users create a new tab (Group Policy (Administrative Templates))"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/newtabpagelocation"
    kind: "learn"
videos: []
related: ["microsoft-edge-upgraded-copilot-new-tab-page","group-policy"]
controls:
  - governs: "A dedicated switch for the modern Enterprise new tab page experience"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting in the Edge policy reference or the Microsoft 365 admin center at the time of writing (December 2026)."
  - governs: "Whether Microsoft content is displayed on the Edge new tab page"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Startup, home page and new tab page > Allow Microsoft content on the new tab page"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/newtabpagecontentenabled"
    api:
      kind: "other"
      call: "Registry value NewTabPageContentEnabled (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/newtabpagecontentenabled"
    note: "Disabled hides Microsoft content. Takes precedence over Microsoft 365 admin center settings. Not published whether the modern experience honours it."
  - governs: "Which page opens when users create a new tab"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Startup, home page and new tab page > Configure the new tab page URL"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/newtabpagelocation"
    api:
      kind: "other"
      call: "Registry value NewTabPageLocation (REG_SZ) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/newtabpagelocation"
    note: "On Windows, only on domain-joined, Microsoft Entra-joined or management-enrolled devices. If not configured, the default new tab page is used."
  - governs: "Whether Microsoft 365 content is allowed on the Edge new tab page for the organisation"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Org settings > Services > News > Microsoft Edge new tab page > Allow Microsoft 365 content on the new tab page"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/manage-industry-news"
    api: null
    note: "Ignored when the NewTabPageContentEnabled policy is set. Not published whether the modern experience honours it."
confidence: "medium"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-10-09T22:04:35"
changes:
  - date: "2026-12-05"
    note: "First briefing: Edge release notes list the modern Enterprise new tab page as a controlled rollout; no dedicated policy is documented, so existing new tab page policies are listed."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 52 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-05"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 52
  confirmed: 46
  unconfirmed: 2
  contradicted: 4
  attempts: 1
  hash: "8028ae355a191e8248c84a33adcc3c31"
---

## What's changing

Microsoft Edge for Business is replacing its Enterprise new tab page with what the roadmap item calls "a modern experience for the New Tab Page (NTP)". Microsoft Learn does not describe the new design yet, so what follows about its behaviour is the roadmap's description and the Edge release notes, which repeat it.

The Edge release notes list the change as **Enterprise New Tab Page experience** in Beta 146 (February 19, 2026), Stable 146.0.3856.59 (March 13, 2026) and Beta 159.0.4402.7 (November 19, 2026), each time with the note "This is a controlled feature rollout. If you don't see this feature, check back as we continue our rollout." The same notes list the **Copilot New Tab Page** as a separate item, so this is not the Copilot new tab page covered in [the upgraded Copilot new tab page briefing](/features/microsoft-edge-upgraded-copilot-new-tab-page/). Microsoft has not stated whether the new experience reaches every Edge for Business user automatically or needs an admin step.

Today's Enterprise new tab page, documented on Microsoft Learn, offers a **Work** tab with recently used Microsoft 365 documents, recent SharePoint sites, upcoming Outlook events, Microsoft 365 apps and To Do tasks. Microsoft has not said which of these the modern design keeps.

The roadmap item is **In development**, with a target of November CY2026 for General Availability in the Worldwide (Standard Multi-Tenant) cloud on the Web platform. That target has passed while the status still reads In development, and the release notes have described the rollout since March 2026: both are reported here as Microsoft gives them.

## Why it matters

The new tab page is the screen users see most often in the browser, and many organisations have shaped it with policy: hiding Microsoft content, or pointing new tabs at an intranet page. A redesign raises one practical question for administrators: do those policies still hold on the new layout? For the Copilot new tab page Microsoft published a table of supported and unsupported policies; for this experience it has published none.

Microsoft has not stated what happens on arrival. The release-note wording of a controlled feature rollout suggests users may simply start seeing the new layout, so expect help-desk questions about a changed start page and plan the communication now rather than after the first calls.

## Risk assessment

**Data exposure**
- The current Work tab shows Microsoft 365 content, and Microsoft Learn states it "always respects the permissions that are set on documents". Microsoft has not described what content the modern design shows. Until it does, NewTabPageContentEnabled is the documented policy that stops Microsoft content appearing on the new tab page.

**Security & identity**
- No change documented: Microsoft describes no new sign-in, connection or identity behaviour for this experience.

**Autonomy & actions**
- No change documented: the roadmap item describes a page design, not anything that acts on a user's behalf.

**Change & support**
- Users will see a different start page, possibly without warning given the controlled rollout. Training material and screenshots of the current Work tab may go out of date.
- Microsoft has not published which existing new tab page policies the modern experience honours, so a tenant that relies on NewTabPageContentEnabled or NewTabPageLocation should confirm their effect once the new layout appears.

## Cost and licensing

Licensing for the modern Enterprise new tab page is not yet published; neither the roadmap item nor the release notes name a licence. For the current experience, the Edge Beta 135 release notes describe the Work feed as "available on the New Tab Page (NTP) for Work Feed-eligible Commercial users with a Microsoft 365 subscription"; Microsoft has not said whether the same applies to the new design.

No meter is documented for this feature at the time of writing (December 2026). The cost the sources do show is admin time: reviewing new tab page policies and preparing user communication.

## Scope

- **Users:** Microsoft Edge for Business users, per the roadmap item. Which profiles or licences are in scope is not stated.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists. Other clouds are not listed on the record.
- **Platforms:** Web, per the roadmap record.
- **Rollout:** a controlled feature rollout according to the Edge release notes, listed in Stable 146 and again in Beta 159.
- **Prerequisites and admin roles:** not stated.

## Governance guidance

### Before rollout
- Check whether your Edge policy sets NewTabPageContentEnabled, and decide whether Microsoft content should appear on the new tab page.
- Check whether NewTabPageLocation points new tabs at an internal page; if it does, users may not see the Enterprise new tab page at all.
- Review the Microsoft Edge new tab page options in the Microsoft 365 admin center News panel, remembering that NewTabPageContentEnabled overrides them when set.
- Brief the service desk that the Edge for Business new tab page layout is changing under a controlled rollout.

### At rollout
- Compare a test user's new tab page on Edge Beta 159 or later against your NewTabPageContentEnabled and NewTabPageLocation settings.
- Update screenshots and user guidance that show the current Work tab.

### After rollout
- Record which new tab page policies the modern experience honours and share the result with whoever owns your Edge baseline.
- Watch Message center and the Edge Stable release notes for a policy that controls this experience directly.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>A dedicated switch for the modern Enterprise new tab page experience</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such setting in the Edge policy reference or the Microsoft 365 admin center at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Microsoft content is displayed on the Edge new tab page</strong><br><small>User</small><br><small class="controls__note">Disabled hides Microsoft content. Takes precedence over Microsoft 365 admin center settings. Not published whether the modern experience honours it.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Startup, home page and new tab page › Allow Microsoft content on the new tab page <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/newtabpagecontentenabled" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value NewTabPageContentEnabled (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/newtabpagecontentenabled" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which page opens when users create a new tab</strong><br><small>User</small><br><small class="controls__note">On Windows, only on domain-joined, Microsoft Entra-joined or management-enrolled devices. If not configured, the default new tab page is used.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Startup, home page and new tab page › Configure the new tab page URL <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/newtabpagelocation" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value NewTabPageLocation (REG_SZ) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/newtabpagelocation" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Microsoft 365 content is allowed on the Edge new tab page for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Ignored when the NewTabPageContentEnabled policy is set. Not published whether the modern experience honours it.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Org settings › Services › News › Microsoft Edge new tab page › Allow Microsoft 365 content on the new tab page <a href="https://learn.microsoft.com/microsoft-365/admin/manage/manage-industry-news" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no policy or admin setting that turns the modern Enterprise new tab page on or off at the time of writing (December 2026); the rows below are existing new tab page controls, and Microsoft has not published whether the new design honours them. NewTabPageContentEnabled takes precedence over the Microsoft 365 admin center News settings for profiles signed in with Microsoft Entra ID. NewTabPageLocation replaces the new tab page with a URL you choose, which is the most complete existing way to keep users off it. Both policies can be deployed through Group Policy or the registry values shown.

## Open questions

- What does the modern Enterprise new tab page show, and does it keep the Work tab's Microsoft 365 documents, SharePoint sites, events and To Do tasks? Watch the Microsoft Edge Enterprise new tab page article on Learn.
- Does the new experience arrive for every Edge for Business user automatically, or is there an admin opt-in or opt-out? Watch Message center and the Edge Stable release notes.
- Which existing new tab page policies (NewTabPageContentEnabled, NewTabPageLocation, quick links, logo and background policies) does the modern design honour?
- Will a dedicated Edge policy control this experience, as CopilotNewTabPageEnabled does for the Copilot new tab page?
- Does any licence condition apply, or is it available to every Edge for Business user signed in with a work account?

<!-- rationale
risk: Low. Microsoft describes only a redesign of the new tab page and documents no new data access; existing new tab page policies such as NewTabPageContentEnabled and NewTabPageLocation remain in the Edge policy reference.
cost: Low. The only cost the sources show is admin time to check policies and brief the service desk; licensing for the new experience is not yet published.
impact: High. The new tab page is a default surface that Edge for Business users see every time they open a tab, so a redesign is noticed by most users.
-->

<!-- verifier-findings (2026-12-05, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters: opening sentence / behaviour: The new tab page is the screen users see most often in the browser. | Found: Searched: Microsoft Edge new tab page "most" "frequently" opened; read Enterprise NTP and the privacy-page search excerpt. Neither gives comparative screen-view frequency. | Fix: Remove 'The new tab page is the screen users see most often in the browser, and' and begin the sentence with the policy-configuration statement.
- [unsupported, major] Why it matters: opening sentence / behaviour: Many organisations have already shaped the new tab page with content or intranet policies. | Found: Searched: Microsoft Edge enterprise new tab page organisations adopted policies intranet NewTabPageLocation content deployment; read policy references and deployment search excerpts. They describe configuration capabilities, not adoption by many organisations. | Fix: Replace 'many organisations have shaped it with policy: hiding Microsoft content, or pointing new tabs at an intranet page' with 'organisations can configure it with policy: hiding Microsoft content, or pointing new tabs at an intranet page'.
- [contradicted, blocker] Risk assessment: Change & support; Governance controls: applicability sentence; Open questions / absence: Microsoft has not published whether the modern Enterprise new tab page honours the existing content and URL controls. | Found: The policy behavior outlined in this section applies exclusively to users who have the Copilot new tab page enabled. For all other users, the existing new tab page policies remain unchanged. | Fix: Replace the blanket uncertainty about existing content and URL controls in the prose with: 'Microsoft documents NewTabPageContentEnabled for Edge profile types including Microsoft Entra ID profiles, and NewTabPageLocation determines the page opened for new tabs on supported managed devices. The Copilot configuration article says existing new tab page policies remain unchanged for users without Copilot new tab page enabled.' Retain only the narrower absence of a modern-design-specific compatibility table. The supporting pages are https://learn.microsoft.com/deployedge/microsoft-edge-policies/newtabpagecontentenabled, https://learn.microsoft.com/deployedge/microsoft-edge-policies/newtabpagelocation and https://learn.microsoft.com/deployedge/microsoft-edge-management-configure-the-copilot-new-tab-page. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-management-configure-the-copilot-new-tab-page
- [contradicted, blocker] Scope: Prerequisites / absence: Prerequisites for the Enterprise new tab page are not stated. | Found: | Enterprise New tab page | Requires O365 | Requires O365 | No | N/A | | Fix: Replace the prerequisites part of the Scope bullet with: 'Existing Enterprise new tab page prerequisites: Microsoft documents O365 for Microsoft Entra ID and Microsoft Entra ID Free profiles. Prerequisites specific to the modern design are not yet published.' Cite https://learn.microsoft.com/deployedge/microsoft-edge-security-identity. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-security-identity
- [contradicted, blocker] Scope: Users / absence: Which profiles or licences are in scope is not stated. | Found: | Feature | Microsoft Entra ID | Microsoft Entra ID Free | On-premises AD DS | MSA | ... | Enterprise New tab page | Requires O365 | Requires O365 | No | N/A | | Fix: Replace 'Which profiles or licences are in scope is not stated' with 'Microsoft's existing Enterprise New tab page support table lists Microsoft Entra ID and Microsoft Entra ID Free profiles as requiring O365, on-premises AD DS as No, and MSA as N/A. Profile or entitlement changes specific to the modern design are not yet published.' Cite https://learn.microsoft.com/deployedge/microsoft-edge-security-identity. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-security-identity
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: distinction from Copilot / behaviour: The same release notes list Copilot New Tab Page separately from Enterprise New Tab Page experience. | Found: Enterprise New Tab Page experience. Microsoft Edge for Business introduces a modern experience for the New Tab Page (NTP). ... Copilot New Tab Page. Search, chat, and explore the web from one search box | Fix: Replace 'The same notes list' with 'The Stable 146.0.3856.59 notes list': the February 19 Beta 146 and November 19 Beta 159 entries do not each list Copilot New Tab Page separately. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-relnote-archive-stable-channel
- [supported, minor] controls[1].note; rendered Governance controls table / applicability: The correctly documented content policy is accompanied by a note saying its applicability to the modern experience is unpublished. | Found: This policy applies for Microsoft Edge to all profile types ... The Enterprise new tab page for profiles signed in using Microsoft Entra ID can be configured in the Microsoft 365 admin portal, but this policy setting takes precedence | Fix: Replace 'Not published whether the modern experience honours it' in this row with 'The policy description covers Microsoft Edge profile types, including Microsoft Entra ID profiles.' Keep the documented disabled behaviour and precedence. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/newtabpagecontentenabled
- [supported, minor] controls[3].ui; rendered Governance controls table; Governance guidance / admin-path: The tenant content control is at Settings > Org settings > Services > News > Microsoft Edge new tab page > Allow Microsoft 365 content on the new tab page. | Found: go to Settings > Org settings > Services > News. ... In the News panel, click Microsoft Edge new tab page. ... Select Allow Microsoft 365 content on the new tab page. | Fix: Keep the cited path. Add this qualification beside it: 'The Enterprise new tab page article uses different labels, including Show Microsoft 365 content on the Microsoft Edge new tab page and Show Work feed content.' Both cited articles describe the News panel: https://learn.microsoft.com/deployedge/microsoft-edge-enterprise-ntp and https://learn.microsoft.com/microsoft-365/admin/manage/manage-industry-news. | Source: https://learn.microsoft.com/microsoft-365/admin/manage/manage-industry-news
- [supported, minor] controls[3].note; rendered Governance controls table / applicability: The correctly documented tenant content control is accompanied by a note saying its applicability to the modern experience is unpublished. | Found: When your users sign in to Microsoft Edge (release 87 or higher) with a valid work or school account ... Select Allow Microsoft 365 content on the new tab page. | Fix: Replace 'Not published whether the modern experience honours it' in this row with 'The documented scope is users signed in to Edge 87 or higher with a valid work or school account.' Keep the NewTabPageContentEnabled precedence qualification. | Source: https://learn.microsoft.com/microsoft-365/admin/manage/manage-industry-news
- [supported, minor] front matter: licensing.model and notes; Cost and licensing; rationale: cost / licensing: The licensing model is unknown because licensing specific to the modern design has not been published. | Found: | Feature | Microsoft Entra ID | Microsoft Entra ID Free | On-premises AD DS | MSA | ... | Enterprise New tab page | Requires O365 | Requires O365 | No | N/A | | Fix: Set licensing.model to 'included'. Replace the opening licensing statement and corresponding notes with: 'Microsoft documents the Enterprise New tab page as requiring O365 for Microsoft Entra ID and Microsoft Entra ID Free profiles. Requirements specific to the modern design are not yet published.' Cite https://learn.microsoft.com/deployedge/microsoft-edge-security-identity. Retain cost 'low' for the analysed admin effort; do not infer an additional charge or a zero charge. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-security-identity
- [contradicted, minor] rationale: impact / consistency: Edge for Business users see this default new tab page surface every time they open a tab. | Found: impact: ... users see every time they open a tab ... Governance guidance: Check whether NewTabPageLocation points new tabs at an internal page; if it does, users may not see the Enterprise new tab page at all. | Fix: Replace the impact rationale with: 'High. A redesign of the Enterprise new tab page is noticeable to users who use that browser surface; organisations that replace it through NewTabPageLocation may not expose it.' Keep the impact rating as a judgement. The URL-replacement mechanism is documented at https://learn.microsoft.com/deployedge/microsoft-edge-policies/newtabpagelocation.
-->
