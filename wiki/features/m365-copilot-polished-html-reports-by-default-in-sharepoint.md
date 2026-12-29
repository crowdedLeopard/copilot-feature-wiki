---
title: "Copilot in SharePoint: built-in design skill applied to HTML reports and dashboards by default"
slug: "m365-copilot-polished-html-reports-by-default-in-sharepoint"
roadmapId: 583106
topic: "m365-copilot"
products: ["SharePoint","Microsoft Copilot (Microsoft 365)"]
summary: "Copilot in SharePoint will style HTML reports and dashboards built from libraries and lists with a built-in design skill, unless a site or organisation design skill exists. No admin action is required; tell report authors."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "January CY2027"
previewDate: null
risk: "low"
cost: "none"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's Copilot in SharePoint page lists creating HTML files among the everyday capabilities included with the Microsoft 365 Copilot licence. Advanced work at scale needs a spending policy and Copilot Credits. No price specific to the design skill is published."
audiences: ["m365-admin","service-owner","change-adoption","end-user"]
tags: ["copilot-in-sharepoint","sharepoint","m365-copilot","skills","accessibility","restricted-content-discovery"]
sources:
  - title: "Microsoft 365 Roadmap 583106"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=583106"
    kind: "roadmap"
  - title: "Extend Copilot in SharePoint with skills"
    url: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-skills"
    kind: "learn"
  - title: "Get started with Copilot in SharePoint"
    url: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started"
    kind: "learn"
  - title: "Restrict discovery of SharePoint sites and content"
    url: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    kind: "learn"
videos: []
related: ["m365-copilot-copilot-in-sharepoint","sharepoint-ai-in-sharepoint-can-generate-code-to-translate-your-intent-into-reliable-workf","sharepoint-html-pages","restricted-content-discovery"]
controls:
  - governs: "Whether the built-in design skill is applied to HTML reports, tenant-wide"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft's skills page says there are no separate admin controls to turn skills on or off. A site or organisation design skill overrides the built-in design, per the roadmap."
  - governs: "Whether a site skill, such as a site's own design skill, is enabled on the site"
    scope: "site"
    ui:
      surface: "SharePoint site (site owner)"
      path: "Settings > Site skills > skill > Disable"
      docs: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-skills"
    api: null
    note: "Managed by the site owner. New and uploaded site skills are enabled by default."
  - governs: "Whether Copilot in SharePoint, and so this feature, appears on a site at all"
    scope: "site"
    ui:
      surface: "SharePoint admin center"
      path: "Sites > Active sites > site > Settings > Restrict content from Microsoft Copilot"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    api:
      kind: "powershell"
      call: "Set-SPOSite -Identity <site-url> -RestrictContentOrgWideSearch $true"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    note: "Removes Copilot in SharePoint and AI actions from the site, not only the design skill. Requires a Microsoft Copilot licence and SharePoint Advanced Management."
confidence: "medium"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2026-12-10T00:09:47"
changes:
  - date: "2026-12-10"
    note: "New briefing: built-in design skill for HTML reports in Copilot in SharePoint, targeted for January CY2027."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 52 statements confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 54 statements confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 58 statements confirmed"
version: 1
verification:
  status: "verified"
  date: "2026-12-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 58
  confirmed: 58
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "3ccd938febf1564e4cb2afe549a3cce1"
---

## What's changing

Copilot in SharePoint will apply a built-in design skill automatically when a user asks it to create an HTML report or dashboard from files in a document library or from a list. The roadmap item states that reports get a consistent look: clean layouts, colour used to show status and meaning, accessible charts and clearly formatted numbers. If the organisation or the site already provides its own design skill or instructions, Copilot uses those instead. The roadmap item says no admin action is required.

Microsoft Learn does not describe this design skill yet, so what follows about its behaviour is the roadmap's description. Learn does describe the mechanism it builds on: Copilot in SharePoint includes built-in skills that are available by default, which Microsoft creates and maintains and which users cannot edit directly. Users can list the built-in skills by entering `/skills` in the Copilot in SharePoint chat. Site owners can also keep site skills, Markdown files stored in the site's **Agent Assets** library and managed from **Settings > Site skills**.

The roadmap item is **In development**, targeted for **January CY2027**, for general availability on the web in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

Expect the reports people already generate with Copilot in SharePoint to change appearance from the January CY2027 target, without anyone choosing it. Teams that circulate these reports, or compare them month to month, will notice the new layout and colours first, so the support load is mostly questions about why a report looks different.

The override rule is the part a service owner can use. Where a site needs its own house style, for example a programme office that reports status in fixed colours, a site skill or instructions on that site take precedence over the built-in design, according to the roadmap. That puts the look of reports in the hands of whoever holds **Edit** permission on the site, because by default any user with Edit permission can create a site skill.

## Risk assessment

**Data exposure**
- No change described: the roadmap describes a change to how reports are styled, not to which files or lists Copilot reads. The skills page says a skill can act only on sites and content the person running it already has permission to access.
- Restricted Content Discovery still applies: where it is on for a site, Copilot in SharePoint and AI actions do not appear on that site.

**Security & identity**
- No change described. Microsoft's page says skills do not expand access or introduce capabilities beyond what Copilot in SharePoint provides.

**Autonomy & actions**
- No new actions described: the roadmap describes styling of a report the user asked for. Read any design skill a site adopts before relying on it, since a site skill is a set of written instructions Copilot follows.

**Change & support**
- Reports change appearance by default. Users who relied on the previous look, or on a personal skill for styling, may need to adjust; the roadmap names organisation and site design skills as taking precedence, not personal skills.
- A site design skill is a file anyone with Edit permission on the site can create by default, so a site's report style can change when a member edits it.

## Cost and licensing

- **Licence:** the Get started with Copilot in SharePoint page says users must have an active Microsoft 365 Copilot licence, and lists "Create HTML, Word, Excel, or PowerPoint files" among the capabilities included with that licence.
- **Meter:** advanced work, such as creating and editing files at scale, requires usage-based billing and consumes Copilot Credits through a spending policy. Copilot asks a user with credits to approve credit use before continuing. Whether a report built from a large library or list crosses the working-at-scale threshold is not stated for this feature.
- **Indirect costs:** communication to report authors, and site owners' time if they write site design skills.
- **Not yet published:** any price or credit rate specific to the built-in design skill.

## Scope

- **Users:** people with a Microsoft 365 Copilot licence using Copilot in SharePoint on the web, who ask for an HTML report or dashboard from a document library or a list.
- **Roles:** site owners manage site skills from **Settings > Site skills**; SharePoint administrators manage Restricted Content Discovery.
- **Clouds:** the roadmap item lists Worldwide (Standard Multi-Tenant). The Get started page says GCC, GCC High, DoD, Office 365 air-gapped cloud environments and Microsoft 365 operated by 21Vianet don't currently support Copilot in SharePoint.
- **Platform:** Web.
- **Rollout:** general availability, targeted for January CY2027; status In development.

## Governance guidance

### Before rollout
- Tell people who build reports with Copilot in SharePoint that new HTML reports and dashboards will follow a built-in design from the January CY2027 target.
- Identify sites whose reports must follow a fixed house style, and ask their owners to prepare a site skill with design instructions under **Settings > Site skills**.
- List the sites where Restricted Content Discovery is on, since Copilot in SharePoint does not appear there and those sites see no change.

### At rollout
- Ask a pilot user to create an HTML report from a library on a site with no design skill and on one with a site design skill, and compare which design is applied.
- Have the pilot user enter `/skills` in the Copilot in SharePoint chat to see the built-in skills listed and check the skill indicator card when a report is generated.

### After rollout
- Review the **Site skills** page on sites that publish reports, and disable any site skill that conflicts with the agreed style.
- Watch Message center and the Copilot in SharePoint skills page for documentation of the design skill and of organisation-level design skills.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the built-in design skill is applied to HTML reports, tenant-wide</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft's skills page says there are no separate admin controls to turn skills on or off. A site or organisation design skill overrides the built-in design, per the roadmap.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a site skill, such as a site's own design skill, is enabled on the site</strong><br><small>Site</small><br><small class="controls__note">Managed by the site owner. New and uploaded site skills are enabled by default.</small></td><td data-label="Admin UI"><strong>SharePoint site (site owner)</strong><br>Settings › Site skills › skill › Disable <a href="https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-skills" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot in SharePoint, and so this feature, appears on a site at all</strong><br><small>Site</small><br><small class="controls__note">Removes Copilot in SharePoint and AI actions from the site, not only the design skill. Requires a Microsoft Copilot licence and SharePoint Advanced Management.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Sites › Active sites › site › Settings › Restrict content from Microsoft Copilot <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site-url&gt; -RestrictContentOrgWideSearch $true</code> <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft's skills page states that there are no separate admin controls to turn skills on or off, and that users cannot edit built-in skills directly; the way to change the design is the override the roadmap describes, a site or organisation design skill. Site skills are managed by site owners, not from an admin centre. By default any user with **Edit** permission on the site can create a site skill and any user with **View** permission can use it; the page says you can break permission inheritance on the **Agent Assets** library to restrict this. Restricted Content Discovery removes Copilot in SharePoint from a site altogether, so it is not a way to keep Copilot while declining only the new design. It needs a Microsoft Copilot licence and SharePoint Advanced Management.

## Open questions

- What does the roadmap mean by an organisation's own design skill or instructions, given that the skills page documents personal and site skills? Watch the Copilot in SharePoint skills page.
- Does a user's personal skill with styling instructions take precedence over the built-in design skill?
- Will the built-in design skill be listed under **Built-in skills** when users enter `/skills`, and can a site disable it?
- Can a report built from a large library or list cross the working-at-scale threshold and ask for Copilot Credits? Watch the Get started with Copilot in SharePoint page.

<!-- rationale
risk: Low. The change affects how generated reports look; Microsoft describes no new data access, and the skills page says skills do not expand user permissions.
cost: None. Creating HTML files is listed among the Copilot in SharePoint capabilities included with the Microsoft 365 Copilot licence; work at scale is billed separately in Copilot Credits.
impact: Medium. Copilot-licensed users who ask Copilot in SharePoint for HTML reports or dashboards will see a different default look; other users notice nothing.
-->
