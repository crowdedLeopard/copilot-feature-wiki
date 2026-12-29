---
title: "SharePoint: redesigned site News page with Copilot capabilities for licensed users"
slug: "sharepoint-updates-to-news-page-in-sharepoint-sites"
roadmapId: 499654
topic: "modern-work"
products: ["SharePoint"]
summary: "The News page that lists a site's news (reached from \"See all\" on the News web part) has a new design and Copilot capabilities for licensed users. Launched; Microsoft documents no switch for it, so check sites under review."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "February CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "act-now"
licensing:
  model: "unknown"
  notes: "The roadmap says the Copilot capabilities go to licensed users but does not name the licence. The Copilot in SharePoint page includes everyday capabilities with the Microsoft 365 Copilot licence but does not name the News page."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["sharepoint","sharepoint-news","copilot-in-sharepoint","restricted-content-discovery","user-experience","gcc","gcc-high","dod"]
sources:
  - title: "Get started with Copilot in SharePoint"
    url: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started"
    kind: "learn"
  - title: "Restrict discovery of SharePoint sites and content"
    url: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    kind: "learn"
  - title: "Set-SPOTenant"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 499654"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=499654"
    kind: "roadmap"
videos: []
related: ["m365-copilot-copilot-in-sharepoint","restricted-content-discovery","sharepoint-cross-post-sharepoint-news-to-engage","microsoft-viva-campaigns-in-sharepoint"]
controls:
  - governs: "Tenant or site switch for the redesigned News page"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft documents no setting to keep the previous News page design at the time of writing (December 2026)."
  - governs: "Switch specific to the News page's Copilot capabilities"
    scope: "tenant"
    ui: null
    api: null
    note: "No News page setting is documented. Site AI settings and Restricted Content Discovery govern Copilot in SharePoint entry points; their pages do not name the News page."
  - governs: "Whether a site shows AI entry points and is discoverable by Microsoft Copilot (today's alternative)"
    scope: "site"
    ui:
      surface: "SharePoint admin center"
      path: "Sites > Active sites > site > Settings > Restrict content from Microsoft Copilot"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    api:
      kind: "powershell"
      call: "Set-SPOSite -Identity <site-url> -RestrictContentOrgWideSearch $true"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    note: "Removes the Copilot button and AI actions from the site and limits Copilot discovery; does not change permissions. Not documented for the News page. Needs Copilot licensing and SharePoint Advanced Management."
confidence: "low"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-03-31T23:15:47"
changes:
  - date: "2026-12-07"
    note: "New briefing on the redesigned SharePoint site News page and its Copilot capabilities, launched with general availability from late February 2026."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 48 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 47 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 45 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 45
  confirmed: 43
  unconfirmed: 2
  contradicted: 0
  attempts: 0
  hash: "69b3c90773feecd51593922855c95c1e"
---

## What's changing

Microsoft has redesigned the News page of SharePoint sites and added Copilot capabilities to it for licensed users. The News page lists the news items in a given site, and people usually reach it from the "see all" link on a News web part.

Microsoft Learn does not describe this page or its Copilot capabilities at the time of writing (December 2026), so what follows about the feature is the roadmap's description. The roadmap does not say which Copilot capabilities appear, which licence counts as "licensed", or whether the new design can be turned off.

The roadmap item's status is Launched, with a target of February CY2026 and release phases General Availability and Targeted Release. Microsoft updated the item on 9 February 2026 to say that the general availability rollout was starting in late February.

## Why it matters

Every site that publishes news has a News page, so this change reaches news readers across the tenant rather than one group. Microsoft has not stated what happens on arrival or whether an administrator can keep the previous design; given the Launched status, expect the new page to be in place already, and plan support and communications on that basis.

The Copilot capabilities are the part that matters for governance. They add an AI entry point next to site news, and Microsoft has not described what that Copilot can read or do there. Organisations that are still reviewing permissions on news-heavy sites before wider Copilot use should check how this page behaves on those sites.

## Risk assessment

**Data exposure**
- Microsoft has not described what content the News page's Copilot capabilities read. Confirm in a test site whether the Copilot answers draw only on the site's news or on wider content before relying on it for sensitive sites.
- Restricted Content Discovery removes AI-powered entry points, such as the Copilot button, from the sites it covers, and does not change permissions. Its page does not name the News page, so test it there before relying on it.

**Security & identity**
- No change documented: the roadmap describes a page redesign and Copilot capabilities for licensed users, not new permissions or sharing.

**Autonomy & actions**
- Microsoft has not described any action the Copilot capabilities take on this page. Treat them as an assistant to the reader until Microsoft documents otherwise.

**Change & support**
- A redesigned page that many readers use means questions to the service desk and to intranet owners. Give news authors and site owners a short note on the new layout.
- The roadmap gives the Copilot capabilities to licensed users; prepare support for "why don't I see Copilot here".

## Cost and licensing

**Licence.** The roadmap gives the Copilot capabilities to "licensed users" without naming the licence. The [Copilot in SharePoint](https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started) page says users must have an active Microsoft 365 Copilot licence and that everyday Copilot in SharePoint capabilities are included with it at no extra cost, but it does not name the News page. Which licence unlocks the News page's Copilot capabilities is not yet published.

**Meter.** No meter or Copilot Credits rate is documented for this page at the time of writing (December 2026).

**Indirect costs.** Admin time to test the page on sensitive sites, and communication to news authors and readers about the new design.

## Scope

- **Users:** anyone who opens a site's News page; the Copilot capabilities are for licensed users, per the roadmap.
- **Clouds:** the roadmap lists Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD. The Copilot in SharePoint page states that GCC, GCC High and DoD don't currently support Copilot in SharePoint; whether the News page's Copilot capabilities are part of Copilot in SharePoint is not stated.
- **Platforms:** Web.
- **Rollout:** Targeted Release and General Availability; general availability rollout started in late February 2026, per the roadmap.
- **Prerequisites:** not yet published.

## Governance guidance

### Before rollout
- Identify the sites that publish sensitive news and are still under permissions review, from SharePoint admin center > Sites > Active sites.
- Decide with communications owners whether those sites should keep Copilot entry points while the review runs.

### At rollout
- Open the News page through "See all" on a test site with a licensed and an unlicensed account, and record what Copilot shows each of them.
- Turn on Restricted Content Discovery for a test site (SharePoint admin center > Sites > Active sites > site > Settings) and check whether the News page still shows Copilot.
- Send news authors and site owners a short note on the new News page layout.

### After rollout
- Watch service desk tickets for News page questions and missing Copilot options.
- Check Message center and the Copilot in SharePoint page for a documented control or licence statement for the News page.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant or site switch for the redesigned News page</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft documents no setting to keep the previous News page design at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Switch specific to the News page's Copilot capabilities</strong><br><small>Tenant</small><br><small class="controls__note">No News page setting is documented. Site AI settings and Restricted Content Discovery govern Copilot in SharePoint entry points; their pages do not name the News page.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a site shows AI entry points and is discoverable by Microsoft Copilot (today's alternative)</strong><br><small>Site</small><br><small class="controls__note">Removes the Copilot button and AI actions from the site and limits Copilot discovery; does not change permissions. Not documented for the News page. Needs Copilot licensing and SharePoint Advanced Management.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Sites › Active sites › site › Settings › Restrict content from Microsoft Copilot <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site-url&gt; -RestrictContentOrgWideSearch $true</code> <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft documents no tenant or site setting for the News page itself at the time of writing (December 2026); the Set-SPOTenant reference has no News page or Copilot parameter of that kind.

Two existing controls sit near this feature. Restricted Content Discovery is managed by SharePoint administrators by default, needs the organisation to be licensed for Copilot with SharePoint Advanced Management available, and removes AI entry points from the sites it covers; it also takes those sites out of organisation-wide search and Copilot discovery, so use it selectively. Site owners have a Site AI settings panel (Settings > Site AI) that can hide the Copilot button on site pages for site visitors only. Neither page names the News page, so test both before relying on them for it.

## Open questions

- Which licence makes a user "licensed" for the News page's Copilot capabilities: Microsoft 365 Copilot, or something else? Watch the Copilot in SharePoint page.
- Are the News page's Copilot capabilities part of Copilot in SharePoint, and so governed by Site AI settings and Restricted Content Discovery?
- Do the Copilot capabilities reach users in GCC, GCC High and DoD, given that the Copilot in SharePoint page says those clouds don't currently support Copilot in SharePoint?
- Can an administrator keep the previous News page design or turn off its Copilot capabilities for the tenant or a site? Watch Message center and the Set-SPOTenant reference.
- What content does the News page's Copilot draw on: the site's news only, or wider content the user can access?

<!-- rationale
risk: Medium. A new Copilot entry point on the News page of SharePoint sites, with no documented control specific to it; Restricted Content Discovery is the nearest existing site-level control.
cost: Low. The roadmap gives the Copilot capabilities to "licensed users" without naming the licence, and no meter is documented for this page; the known cost is admin time and user communication.
impact: Medium. Readers who open a site's full news list through "See all", and the news authors and site owners whose content appears there, notice the new design.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters: first sentence / behaviour: Every site that publishes news has a News page. | Found: Searched: SharePoint "News page" "every". Read using-web-parts and news hub walkthrough excerpts and the roadmap; they describe news displays and the page's purpose, not universal provision on every news-publishing site. | Fix: Replace 'Every site that publishes news has a News page, so this change reaches news readers across the tenant rather than one group' with 'The roadmap describes a change to the page that renders news items in a given site; plan communications for readers who use that page'.
- [unsupported, major] Why it matters: second paragraph; rationale: risk / behaviour: The new Copilot capabilities add an AI entry point next to site news. | Found: Searched: "News page" "Copilot" "content" "actions". Read roadmap, get-started, news-reader and release-notes excerpts; none states the interface or placement of this update's Copilot capabilities. | Fix: Replace 'They add an AI entry point next to site news, and Microsoft has not described what that Copilot can read or do there' with 'The roadmap adds Copilot capabilities for licensed users but does not describe their interface, content scope or actions.' In the risk rationale, replace 'A new Copilot entry point on the News page of SharePoint sites' with 'New Copilot capabilities on the News page of SharePoint sites'.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Scope: Rollout; front matter: changes[0] / record: General availability rollout started in late February 2026. | Found: Updated February 9, 2026: GA rollout for this item is starting in late February. | Fix: Replace the Scope rollout bullet with 'Rollout: Targeted Release and General Availability; the 9 February 2026 roadmap update said general availability rollout was starting in late February, and the current status is Launched.' In changes[0].note, replace 'with general availability from late February 2026' with 'with a February CY2026 roadmap target'.
- [supported, minor] front matter: licensing.model and licensing.notes / licensing: The licensing model for the News page update is unknown. | Found: To access SharePoint, users in your organization need to be assigned a license that includes SharePoint. | Fix: Set licensing.model to 'included' for the redesigned SharePoint News page. Add to licensing.notes: 'Users in the organisation need a licence that includes SharePoint. The specific licence that unlocks the News page Copilot capabilities is not yet published.' Cite https://learn.microsoft.com/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-service-description. Retain the narrower Copilot entitlement gap. | Source: https://learn.microsoft.com/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-service-description
- [supported, minor] Scope: Prerequisites / absence: Prerequisites for the News page update are not yet published. | Found: To access SharePoint, users in your organization need to be assigned a license that includes SharePoint. | Fix: Replace the bullet with 'Prerequisites: users in the organisation need a licence that includes SharePoint; additional prerequisites specific to this redesigned News page are not yet published.' Cite https://learn.microsoft.com/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-service-description. The targeted News page prerequisites search found no additional feature-specific requirement. | Source: https://learn.microsoft.com/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-service-description
- [supported, minor] controls[2].note; Risk assessment: Data exposure; Governance controls / applicability: Restricted Content Discovery is not documented for the News page. | Found: Restricted Content Discovery restricts usage of AI-powered features in SharePoint. Users don't see entry points such as the Copilot button, AI actions menus (including creating agents), or Create pages with AI. | Fix: Replace 'Not documented for the News page' in controls[2].note with 'Microsoft describes this control as restricting AI-powered features in SharePoint; it does not describe the redesigned News page separately.' Use the same qualification instead of the News-page applicability caveat in the Data exposure bullet and Governance controls prose. Keep the proposed site test. | Source: https://learn.microsoft.com/sharepoint/restricted-content-discovery
- [supported, minor] Governance guidance: At rollout, Restricted Content Discovery bullet / admin-path: The checklist gives SharePoint admin center > Sites > Active sites > site > Settings as the route to enable Restricted Content Discovery. | Found: Open the Settings tab, and then turn Restrict content from Microsoft Copilot on. | Fix: Complete the parenthesised path as 'SharePoint admin center > Sites > Active sites > site > Settings > Restrict content from Microsoft Copilot'. | Source: https://learn.microsoft.com/sharepoint/restricted-content-discovery
-->
