---
title: "SharePoint: Copilot 'Refine' in the page text editor adds keep writing and grounding documents"
slug: "sharepoint-text-editor-copilot-refine-update"
roadmapId: 497132
topic: "modern-work"
products: ["SharePoint"]
summary: "Copilot in the SharePoint rich text editor is planned to keep writing, use a grounding document and take free-text refinement requests. Page authors with a Microsoft Copilot licence are affected; admins should brief authors."
status: "in-development"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "July CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Copilot in the SharePoint rich text editor is available to users with a Microsoft Copilot license and sits in the 'Microsoft 365 Copilot for SharePoint' service plan. Nothing specific to the Refine update is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["sharepoint","sharepoint-pages","sharepoint-news","copilot-in-sharepoint","m365-copilot","licensing"]
sources:
  - title: "Microsoft 365 Roadmap 497132"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=497132"
    kind: "roadmap"
  - title: "Frequently asked questions about agents in SharePoint and the rich text editor"
    url: "https://support.microsoft.com/office/frequently-asked-questions-about-copilot-in-sharepoint-eb1b7668-3d98-4a93-98ef-f0c6dfc694f0"
    kind: "docs"
  - title: "Microsoft Copilot service plan diagnostic tool and service plans for IT admins"
    url: "https://learn.microsoft.com/copilot/implement/copilot-service-diagnostic-tool"
    kind: "learn"
  - title: "Get started with Copilot in SharePoint"
    url: "https://learn.microsoft.com/sharepoint/copilot-in-sharepoint-get-started"
    kind: "learn"
  - title: "Assign or unassign licenses for users in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Disable access to Microsoft 365 services with PowerShell"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/disable-access-to-services-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Which users hold the Microsoft Copilot licence that gives access to Copilot in the rich text editor (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["m365-copilot-copilot-in-sharepoint","sharepoint-page-agent","sharepoint-html-pages","licensing"]
controls:
  - governs: "Which users hold the Microsoft Copilot licence that gives access to Copilot in the rich text editor"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Requires at least the License or User Administrator role."
  - governs: "Whether a user has the Microsoft 365 Copilot for SharePoint service plan (agents and rich text editor)"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > user or group > apps and services"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId <user-id> -AddLicenses $addLicenses -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/disable-access-to-services-with-microsoft-365-powershell"
    note: "$addLicenses carries SkuId and DisabledPlans; DisabledPlans overwrites the user's existing value. The plan also covers SharePoint agents."
  - governs: "Tenant or site switch for Copilot in the rich text editor alone"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft documents access through the Microsoft Copilot licence only at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2025-07-09T23:00:43"
changes:
  - date: "2026-12-09"
    note: "New briefing: Copilot Refine update for the SharePoint rich text editor, with licence and service plan controls."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 47 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-09"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 47
  confirmed: 46
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "5620622605bde517a9c657e01b76cd19"
---

## What's changing

Microsoft plans to extend Copilot in the SharePoint rich text editor (the editor inside the Text web part used to write pages and news posts) so that it does more than rewrite selected text. According to the roadmap item, authors will also be able to ask Copilot to keep writing, add a grounding document, and answer the question "what do you want copilot to change" to refine their content as many times as they like.

Microsoft Learn and Microsoft Support do not describe the Refine update yet, so what follows about its behaviour is the roadmap's description. Microsoft's FAQ describes the current editor: Copilot can rewrite text, change the tone, condense text and elaborate on it, and "When you rewrite with Copilot, only the text in the editor is considered." The FAQ also says the editor's Copilot does not have access to documents or Microsoft Graph data. The roadmap's grounding document would change that, and Microsoft has not yet said which documents an author can pick or how.

The roadmap item is **In development**, targeted for **July CY2025**, for General Availability and Targeted Release, on the web, in the Worldwide (Standard Multi-Tenant) cloud. The target month has passed and the record has not been updated since it was created in July 2025, so treat the date as stale. No Message center post was supplied for this item.

## Why it matters

For a service owner this is mainly a change for page authors. Copilot in the editor moves from fixed actions on existing text towards open-ended drafting, so authors can produce more page text from less of their own, and with a grounding document that text may draw on a file's content. Expect questions from communications and intranet teams, and plan a short note on reviewing Copilot-drafted text before publishing to a wide audience.

Microsoft has not stated whether the update reaches licensed authors automatically or needs an admin step. No source says it reaches anyone without a Microsoft Copilot licence, so tenants without those licences should see no change.

## Risk assessment

**Data exposure**
- A grounding document lets an author bring a file's content into page text that may be published to a wider audience than the file's own. How documents are selected, and whether selection respects the author's file permissions, is not yet documented. Today's FAQ says the editor's Copilot reads only the text in the editor.

**Security & identity**
- No change documented: access follows the user's Microsoft Copilot licence, as for the existing editor Copilot.

**Autonomy & actions**
- No change: Copilot drafts text in the editor and the author decides what stays and when the page is published. The roadmap describes nothing that runs without the author.

**Change & support**
- Authors will see a different Copilot pane in the Text web part. The FAQ advises keeping each rich text editor under 3,000 words because Copilot's processing limit is lower than the editor's, which matters more once Copilot can keep writing.

## Cost and licensing

**Licence.** Microsoft's FAQ says the rich text editor's Copilot "is available to users with a Microsoft Copilot license". The Copilot service plan page lists it under the service plan `Microsoft 365 Copilot for SharePoint` ("Copilot in SharePoint - Includes SharePoint agents and a rich text editor").

**Meter.** Microsoft publishes no Copilot Credits rate or separate charge for the Refine update at the time of writing (December 2026). Copilot Credits in SharePoint apply to "advanced work" in the agentic Copilot in SharePoint, which the Get started page describes without mentioning the rich text editor.

**Indirect costs.** Time to brief page authors and, if a site's pages are sensitive, to agree how grounding documents may be used.

**Not yet published.** Whether the grounding document capability carries any licence condition beyond the Microsoft Copilot licence.

## Scope

- **Users:** authors of SharePoint pages and posts who hold a Microsoft Copilot licence, per Microsoft's FAQ for the existing editor Copilot.
- **Where:** the Text web part's rich text editor, on the web.
- **Cloud:** Worldwide (Standard Multi-Tenant), as listed on the roadmap item.
- **Rollout:** General Availability and Targeted Release per the roadmap; no rollout window has been published.
- **Limits:** keep each rich text editor under about 3,000 words for Copilot, per the FAQ.

## Governance guidance

### Before rollout
- Check which page authors hold a Microsoft Copilot licence and the Microsoft 365 Copilot for SharePoint service plan (Microsoft 365 admin center > Users > Active users).
- Decide with intranet and communications owners whether authors may ground page text in documents for sites with a broad audience.
- Prepare a short note for authors on reviewing Copilot-drafted text before publishing, including the 3,000-word guidance.

### At rollout
- Test the Refine pane in a Targeted Release account and record which documents it lets an author choose as grounding.
- Turn off the Microsoft 365 Copilot for SharePoint service plan for any group that must not use the editor's Copilot, noting that the same service plan also covers SharePoint agents.

### After rollout
- Watch the Microsoft Support FAQ for the rich text editor for updated statements on document access.
- Collect author feedback through the thumbs up or down in the rewrite pane and raise quality issues with Microsoft.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users hold the Microsoft Copilot licence that gives access to Copilot in the rich text editor</strong><br><small>User</small><br><small class="controls__note">Requires at least the License or User Administrator role.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a user has the Microsoft 365 Copilot for SharePoint service plan (agents and rich text editor)</strong><br><small>User</small><br><small class="controls__note">$addLicenses carries SkuId and DisabledPlans; DisabledPlans overwrites the user's existing value. The plan also covers SharePoint agents.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › user or group › apps and services <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId &lt;user-id&gt; -AddLicenses $addLicenses -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/disable-access-to-services-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant or site switch for Copilot in the rich text editor alone</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft documents access through the Microsoft Copilot licence only at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft documents access to the editor's Copilot through the Microsoft Copilot licence, and the service plan page groups it with SharePoint agents under one service plan, so turning that plan off affects both. The Get started with Copilot in SharePoint page covers availability settings for the agentic Copilot in SharePoint (Site AI settings, Restricted Content Discovery and the retiring `KnowledgeAgentScope` parameters) and does not mention the rich text editor; whether those settings affect Copilot in the Text web part is not documented. Assigning licences needs at least the License or User Administrator role.

## Open questions

- Which documents can an author add as grounding, and does selection respect the author's existing file permissions?
- Will the Refine update reach licensed authors automatically, or is there an admin or site-level switch? Watch Message center and the rich text editor FAQ.
- Does grounding change the 3,000-word guidance in the FAQ, or count the document against it?
- When will the roadmap target, still July CY2025, be updated?

<!-- rationale
risk: Low. The update changes what an author can ask Copilot to do inside the Text web part; the author still chooses to use it and publishes the result. How a grounding document is chosen is not yet documented.
cost: Low. Microsoft's FAQ says Copilot in the rich text editor is available to users with a Microsoft Copilot license; no separate charge for the Refine update is published, so the known cost is briefing page authors.
impact: Medium. Page and news authors who hold a Microsoft Copilot licence see a changed Copilot pane in the Text web part; readers and other users see no change.
-->

<!-- verifier-findings (2026-12-09, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Change & support; rationale: impact / behaviour: Authors will see a different Copilot pane in the Text web part. | Found: Searched: SharePoint rich text editor Copilot Refine grounding documents keep writing default rollout license cost; SharePoint rich text editor Copilot rewrite replace text keep publish author review. Read roadmap, FAQ and authoring overview; none describes the Refine pane's design. | Fix: Replace the first sentence under Change & support with 'The roadmap plans additional Copilot refinement capabilities for page authors.' Replace the impact rationale's sentence beginning 'Page and news authors' with 'The planned refinement capabilities concern page and news authors using Copilot in the Text web part.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Autonomy & actions; rationale: risk / behaviour: The author reviews suggested text and decides what to retain before publishing. | Found: Review the suggested text, and then replace the existing text or insert the suggestion below it. ... Always review Copilot-generated content before publishing. You're responsible for the accuracy and appropriateness of the content. | Fix: Add the source 'Authoring with Copilot in SharePoint: An overview' at https://support.microsoft.com/topic/authoring-with-copilot-in-sharepoint-an-overview-a22514c9-7bc5-4c04-a599-455d573a1800 to support the author-review statement. | Source: https://support.microsoft.com/topic/authoring-with-copilot-in-sharepoint-an-overview-a22514c9-7bc5-4c04-a599-455d573a1800
-->
