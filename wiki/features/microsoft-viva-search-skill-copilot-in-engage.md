---
title: "Viva Engage: Copilot searches and summarises Engage posts, with citations and links"
slug: "microsoft-viva-search-skill-copilot-in-engage"
roadmapId: 489220
topic: "m365-copilot"
products: ["Microsoft Viva","Microsoft Copilot (Microsoft 365)"]
summary: "Copilot in Viva Engage uses a search skill to find and summarise relevant Engage posts, citing and linking each source. It reaches users with a Microsoft Copilot licence; admins mainly need to tell users and community owners."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "July CY2025"
previewDate: null
risk: "low"
cost: "none"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Included with the Microsoft Copilot licence, which Microsoft's Copilot in Viva Engage setup page names as the requirement. Microsoft 365 agents used from Copilot in Engage follow the same availability and billing as in Microsoft Copilot."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["viva-engage","m365-copilot","licensing","oversharing"]
sources:
  - title: "Set up enhanced Microsoft Copilot in Viva Engage"
    url: "https://learn.microsoft.com/viva/engage/configure-microsoft-365-copilot-in-viva-engage"
    kind: "learn"
  - title: "Viva Engage setup requirements"
    url: "https://learn.microsoft.com/viva/engage/setup"
    kind: "learn"
  - title: "Use Viva Engage in Microsoft 365 Copilot Cowork"
    url: "https://learn.microsoft.com/viva/engage/integrate-viva-engage-with-other-apps/use-viva-engage-microsoft-365-copilot-cowork"
    kind: "learn"
  - title: "Viva Engage networks, groups, and users overview"
    url: "https://learn.microsoft.com/sharepoint/administration/viva-engage-networks-groups-and-users-overview"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 489220"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=489220"
    kind: "roadmap"
  - title: "Which users get Copilot in Viva Engage, and with it the post search (Microsoft Copilot licence) (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users get Copilot in Viva Engage, and with it the post search (Microsoft Copilot licence) (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["microsoft-viva-enhanced-microsoft-copilot-in-viva-engage","m365-copilot-viva-engage-community-agent","oversharing","licensing"]
controls:
  - governs: "Which users get Copilot in Viva Engage, and with it the post search (Microsoft Copilot licence)"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Microsoft's Copilot in Viva Engage setup page says access is controlled by licence assignment."
  - governs: "Engage-specific switch for Copilot in Viva Engage, separate from the licence"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft's setup page states there is no separate Engage setting; the experience follows the Microsoft Copilot licence."
confidence: "medium"
created: "2026-12-02"
updated: "2026-12-03"
roadmapModified: "2025-04-25T22:15:45"
changes:
  - date: "2026-12-02"
    note: "New briefing: Copilot in Viva Engage search with citations, its licence-based control and the gap between roadmap status and Learn."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 34 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-03"
    note: "Removed the open question on audit records for Copilot searches of Engage content, which Microsoft's Copilot audit page documents; added the Viva Engage groups overview as the source for public community visibility."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 46 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 44 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-20"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 44
  confirmed: 42
  unconfirmed: 2
  contradicted: 0
  attempts: 0
  hash: "f96f2acdd56eee17b4de37c3c4f14bec"
---

## What's changing

Copilot in Viva Engage gains a search skill: when a user asks a question, it finds relevant Engage posts, summarises them and gives citations with direct links to the posts. That is the roadmap item's whole description.

Microsoft Learn does not describe a "search skill" by that name. The setup page for [enhanced Microsoft Copilot in Viva Engage](https://learn.microsoft.com/viva/engage/configure-microsoft-365-copilot-in-viva-engage) describes the same behaviour as part of the current experience: when Engage content is needed, Copilot calls Engage tools to search, read and analyse the conversations, communities and storylines the user can access, and sends its response back with references to the source content. The same page says the experience is on by default and that existing users get the new experience automatically once they hold a Microsoft Copilot licence.

The roadmap item lists the status as In development, with a General Availability target of July CY2025, for the Web platform and the Worldwide (Standard Multi-Tenant) cloud. Microsoft Learn already documents Copilot searching Engage content and citing its sources, so the roadmap status and the Learn documentation disagree; the roadmap record was last modified in April 2025.

## Why it matters

The search makes Engage posts easier to find through Copilot, not more widely visible: Microsoft states that Copilot only uses data the user already has permission to see. In practice, posts in public communities that few people browsed can now surface, summarised and linked, in answers to anyone who asks a related question. Expect old or outdated posts to be quoted, and expect community owners to ask why their content appears.

If nobody acts, users with a Microsoft Copilot licence get the behaviour as part of Copilot in Engage, which Microsoft documents as on by default. The decision for a service owner is who holds that licence, and whether users and community managers have been told that Copilot answers in Engage will cite posts.

## Risk assessment

**Data exposure**
- Copilot searches Engage conversations, communities and storylines the user can access, so a post in a public community can be summarised for anyone in the network who asks. Microsoft states Copilot cannot access information the user does not have permission to see; the exposure is discoverability of content already visible.
- Microsoft states that user data and interactions stay within the Microsoft 365 service boundary and that prompts, responses and Microsoft Graph data are not used to train foundation models.

**Security & identity**
- Authorisation is based on the user's existing Microsoft 365 role-based access controls, according to the setup page. No new identity or permission is introduced by the search.

**Autonomy & actions**
- Read-only. Microsoft documents that Copilot in Engage can search, summarise and analyse content and draft posts for the user to review, but cannot post, reply or react on the user's behalf. Acting in Engage needs Copilot Cowork with the Engage plugin set up, which is a separate decision.

**Change & support**
- Summaries can quote outdated or wrong posts with a citation that lends them weight. Expect questions from community managers about content appearing in Copilot answers, and from users about why an answer cites an old post.

## Cost and licensing

**Licence.** Microsoft's [setup page for Copilot in Viva Engage](https://learn.microsoft.com/viva/engage/configure-microsoft-365-copilot-in-viva-engage) says users need a Microsoft Copilot licence and that setup only requires the right licence to be assigned to each user. The search described by this roadmap item works within that experience.

**Agents.** The same page says Microsoft 365 agents used from Copilot in Engage follow the same availability and billing as in Microsoft Copilot. That applies to agents, not to the Engage search itself.

**Indirect costs.** Admin time to check licence assignment and to brief community managers and users.

## Scope

- **Users:** Viva Engage users with a Microsoft Copilot licence. Microsoft's setup requirements page says Microsoft Copilot in Viva Engage runs in the Viva Engage web experience.
- **Content:** Engage conversations, communities and storylines the user can access.
- **Platforms:** Web, per the roadmap record.
- **Clouds:** Worldwide (Standard Multi-Tenant) is the only cloud the roadmap record lists.
- **Rollout:** The roadmap record gives General Availability, In development, with a July CY2025 target.

## Governance guidance

### Before rollout
- Check which users hold a Microsoft Copilot licence (Microsoft 365 admin center > Users > Active users), since that licence decides who gets Copilot in Engage.
- Tell community managers that posts in communities their members can see can be found, summarised and cited by Copilot in Engage.
- Ask owners of high-traffic public communities to archive or correct outdated guidance posts that Copilot could cite.

### At rollout
- Tell licensed Engage users that Copilot answers in Engage cite and link the posts they draw on, and to open the cited post before relying on a summary.
- Remove the Microsoft Copilot licence from any user who must not have Copilot in Engage, as Microsoft's setup page directs.

### After rollout
- Collect reports of summaries citing outdated or wrong posts and route them to the community owners concerned.
- Recheck the Copilot in Viva Engage setup page for any Engage-specific setting Microsoft adds for this experience.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users get Copilot in Viva Engage, and with it the post search (Microsoft Copilot licence)</strong><br><small>User</small><br><small class="controls__note">Microsoft's Copilot in Viva Engage setup page says access is controlled by licence assignment.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Engage-specific switch for Copilot in Viva Engage, separate from the licence</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft's setup page states there is no separate Engage setting; the experience follows the Microsoft Copilot licence.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The Microsoft Copilot licence is the documented control. Microsoft's [setup page](https://learn.microsoft.com/viva/engage/configure-microsoft-365-copilot-in-viva-engage) states that access is controlled by licence assignment, that removing a user's Microsoft Copilot licence turns the experience off for that user, and that there is no separate Engage setting.

What the search can reach follows each user's existing Engage permissions, so community privacy remains the boundary on what Copilot can cite. Acting in Engage is a separate capability through the Engage plugin for [Copilot Cowork](https://learn.microsoft.com/viva/engage/integrate-viva-engage-with-other-apps/use-viva-engage-microsoft-365-copilot-cowork).

## Open questions

- Is the roadmap's "search skill" the same as the Engage tools the Learn setup page describes, or a further change still to ship? Watch the roadmap item and Message center.
- Will Microsoft add an Engage-specific setting to turn off Copilot in Engage, or its search, without removing the Microsoft Copilot licence? Watch the Copilot in Viva Engage setup page.
- Will the search reach clouds beyond Worldwide (Standard Multi-Tenant)? Watch the roadmap item.

<!-- rationale
risk: Low. Microsoft documents that Copilot in Engage only uses content the user can already see and cannot post, reply or react for the user, so the search finds and summarises nothing new beyond existing permissions.
cost: None. Microsoft's setup page says Copilot in Viva Engage only needs a Microsoft Copilot licence assigned to each user; Learn describes Engage search as part of that experience.
impact: Medium. Engage users who hold a Microsoft Copilot licence notice it, and community owners may see their posts quoted in Copilot answers.
-->

<!-- verifier-findings (2026-12-20, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Security & identity / behaviour: The search introduces no new identity. | Found: Searched: "Copilot in Viva Engage" search permissions identity new identity. Read enhanced Copilot setup and Cowork pages. Setup states existing RBAC, not the absence of a new identity; Cowork's identity statement concerns its separate plugin. | Fix: Remove 'No new identity or permission is introduced by the search.' Keep the preceding sentence describing existing Microsoft 365 role-based access controls.
- [unsupported, major] Risk assessment: Security & identity / behaviour: The search introduces no new permission. | Found: Searched: "Copilot in Viva Engage" search permissions identity new identity. Read enhanced Copilot setup and Cowork pages. Existing content-access boundaries are documented, but no passage states that search introduces no permission. | Fix: Remove 'No new identity or permission is introduced by the search.' Keep the preceding sentence describing existing Microsoft 365 role-based access controls.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui and api; controls[1].note; Governance controls; Open questions / absence: The Copilot in Viva Engage setup page states there is no separate Engage setting apart from licence assignment. | Found: Access is controlled by license assignment. To turn the experience off for a user, remove their Microsoft Copilot license. There is no separate Engage setting. | Fix: Keep the cited setup-page statement, but add: 'The Viva feature-access documentation separately lists AI Summarization under the Viva Engage module as manageable by an Engage admin and links to this same setup page; it does not explain how that listing relates to the enhanced Copilot experience.' Cite https://learn.microsoft.com/viva/feature-access-management. The targeted search for '"Copilot in Viva Engage" disable setting PowerShell Microsoft Graph license' and the opened feature-access and Copilot-access pages did not establish a separate switch for this search skill; leave both control sides null. | Source: https://learn.microsoft.com/viva/engage/configure-microsoft-365-copilot-in-viva-engage
- [supported, minor] Governance guidance: Before rollout, first bullet / admin-path: Microsoft 365 admin center > Users > Active users is the page from which to check users' licence assignments. | Found: go to the Users > Active users page. Select the row of the user that you want to assign a license to. In the right pane, select Licenses and Apps. Expand the Licenses section | Fix: Complete the parenthetical path as 'Microsoft 365 admin center > Users > Active users > user > Licenses and Apps > Licenses', matching controls[0].ui. | Source: https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users
-->
