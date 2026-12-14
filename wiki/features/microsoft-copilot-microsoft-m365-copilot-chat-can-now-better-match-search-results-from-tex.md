---
title: "Microsoft 365 Copilot Chat: search results match text inside images in Word and PowerPoint files"
slug: "microsoft-copilot-microsoft-m365-copilot-chat-can-now-better-match-search-results-from-tex"
roadmapId: 570469
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "The roadmap plans better Copilot Chat search matching on text inside images embedded in Word and PowerPoint files, such as scanned contracts. Microsoft has published no switch, default or licence detail yet."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "December CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "act-now"
licensing:
  model: "included"
  notes: "Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible commercial, US Government, and education subscription plans. Licensing specific to this image-text matching enhancement is not yet published."
audiences: ["m365-admin","service-owner","security"]
tags: ["copilot-chat","m365-copilot","copilot-search","ocr","word","powerpoint","microsoft-365-files","oversharing","restricted-content-discovery"]
sources:
  - title: "Microsoft 365 Roadmap 570469"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=570469"
    kind: "roadmap"
  - title: "Restrict discovery of SharePoint sites and content"
    url: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    kind: "learn"
  - title: "License options for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/copilot-license-options"
    kind: "learn"
  - title: "Overview of optical character recognition"
    url: "https://learn.microsoft.com/microsoft-365/documentprocessing/ocr-overview"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Manage Microsoft Copilot Search"
    url: "https://learn.microsoft.com/copilot/manage/copilot-search-manage"
    kind: "learn"
  - title: "What is Microsoft Copilot?"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
videos: []
related: ["sharepoint-copilot-search-in-sharepoint-and-onedrive","m365-admin-center-authoritative-content-management-for-m365-copilot-search"]
controls:
  - governs: "Whether this feature matches text inside images"
    scope: "tenant"
    ui: null
    api: null
    note: "No setting is documented at the time of writing (November 2026)."
  - governs: "Which SharePoint sites Copilot can discover content from (existing control, not specific to this feature)"
    scope: "site"
    ui:
      surface: "SharePoint admin center"
      path: "Sites > Active sites > site > Settings > Restrict content from Microsoft Copilot"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    api:
      kind: "powershell"
      call: "Set-SPOSite -Identity <site-url> -RestrictContentOrgWideSearch $true"
      docs: "https://learn.microsoft.com/sharepoint/restricted-content-discovery"
    note: "Does not change permissions. Applies to organization-wide search and Microsoft Copilot discovery scenarios; it is not a dedicated switch for image-text matching."
confidence: "low"
created: "2026-11-22"
updated: "2026-11-22"
roadmapModified: "2026-11-17T00:31:56"
changes:
  - date: "2026-11-22"
    note: "First briefing: roadmap-only feature with no Learn page, no documented switch, and no stated default or licence."
  - date: "2026-11-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 47 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-22"
    note: "Correction: Restricted Content Discovery is described as covering organisation-wide search and Copilot discovery, not a switch for this feature; licensing model and action rating updated."
  - date: "2026-11-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 50 statements not yet confirmed"
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 43 statements not yet confirmed"
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 42 statements not yet confirmed"
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 47 statements not yet confirmed"
  - date: "2026-12-14"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 45 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-14"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 45
  confirmed: 44
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "b433a4bdf30ad987becc7a7ef6b6c3af"
---

## What's changing

The roadmap item says Copilot Chat will better match search results from text that appears inside images embedded in Word and PowerPoint files. It gives scanned contracts in Word, text from tables and text from images as examples, and describes them as content that was previously difficult to search and find.

The roadmap item is the only description of the feature. At the time of writing (November 2026), the Microsoft 365 Copilot release notes on Microsoft Learn do not list it, and Learn has no page for it. The roadmap does not say which service reads the image text, which file locations are covered, or whether anything is on by default.

The roadmap record lists the status as In development, with a target date of December CY2026, release phase General Availability, platform Web and the Worldwide (Standard Multi-Tenant) cloud. These are Microsoft's targets, not a launch.

## Why it matters

Text inside embedded images is often the least-reviewed content in a tenant: scanned contracts pasted into Word, screenshots of tables, photographed slides. If Copilot Chat can match on it, files whose contents were effectively hidden may start to appear in answers to people who already have access to them. That makes any existing oversharing on the sites holding those files more visible.

Microsoft has not stated what happens on arrival, so base planning on the roadmap's target of December CY2026 and the assumption that Copilot Chat search results change without an administrator acting. Treat it as a communication and access-review task, not a configuration task.

## Risk assessment

- **Data exposure**: Content inside scanned images in Word and PowerPoint files becomes a search target, so overshared files holding scanned contracts or tables are more likely to surface in Copilot Chat. Confirm that results continue to follow each user's existing access. Restricted Content Discovery can limit discovery of selected SharePoint sites and does not change permissions (see the controls table).
- **Security & identity**: The roadmap item names no new identity, permission or connector. No change is documented.
- **Autonomy & actions**: The roadmap item describes search matching only and describes no actions Copilot takes.
- **Change & support**: Users may see files returned for words that appear only in images and ask why. No switch for the feature is documented, so the support answer is to review file access, not to turn the feature off.

## Cost and licensing

No licence, meter or price for this feature is yet published. The roadmap item names no licence, and the Learn release notes do not list the feature.

For context, the Learn page "License options for Microsoft Copilot" says Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible commercial, US Government and education subscription plans. Licensing specific to this feature is not yet published.

SharePoint's separate optical character recognition (OCR) service is documented on Learn with a pay-as-you-go billing note, and whether this feature uses it is not yet published (see Open questions). The indirect cost that is known is admin time to review access to files that hold images of documents.

## Scope

- **Users and licences**: Not yet published; the roadmap item names no licence requirement.
- **Clouds**: The roadmap record lists Worldwide (Standard Multi-Tenant) only. That is a record fact, not a statement that other clouds are excluded.
- **Platforms**: The roadmap record lists Web.
- **Files**: Word and PowerPoint files with embedded images, per the roadmap item.
- **Rollout**: Status In development, target December CY2026. No rollout mechanics, release channel or prerequisites are published.

## Governance guidance

### Before rollout

- Identify which SharePoint and OneDrive libraries hold scanned contracts or image-heavy Word and PowerPoint files, and check who can read them.
- Review those sites for oversharing and decide which are not ready to be discoverable through Copilot.
- Brief the service desk that Copilot Chat may return files because of words that appear only in images.

### At rollout

- Apply Restricted Content Discovery to any site that fails the access review, if SharePoint Advanced Management and a Copilot licence are in place.
- Watch Message center and the Microsoft 365 Copilot release notes for the rollout date and any setting.

### After rollout

- Test Copilot Chat searches with words that appear only inside an image in a test file and note what is returned.
- Re-check the roadmap item for a change of status or target date.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether this feature matches text inside images</strong><br><small>Tenant</small><br><small class="controls__note">No setting is documented at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which SharePoint sites Copilot can discover content from (existing control, not specific to this feature)</strong><br><small>Site</small><br><small class="controls__note">Does not change permissions. Applies to organization-wide search and Microsoft Copilot discovery scenarios; it is not a dedicated switch for image-text matching.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Sites › Active sites › site › Settings › Restrict content from Microsoft Copilot <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOSite -Identity &lt;site-url&gt; -RestrictContentOrgWideSearch $true</code> <a href="https://learn.microsoft.com/sharepoint/restricted-content-discovery" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

No setting that turns this feature on or off, and no automation for one, is documented on Microsoft Learn at the time of writing (November 2026). Restricted Content Discovery is an existing site-level control for organization-wide search and Microsoft Copilot discovery scenarios, not a dedicated switch for image-text matching.

Restricted Content Discovery applies per SharePoint site, requires SharePoint Advanced Management, and by default only SharePoint administrators can manage it. The page says it affects discoverability, not access permissions, and that updates can take time to propagate.

## Open questions

- Is the feature on for everyone by default on arrival, or does an administrator or user have to enable it? Watch Message center and the roadmap item.
- Which licence do users need for this feature, and is any meter or price attached? Watch the Learn licence options page.
- Which service extracts the text from images, and does it use SharePoint's separately documented OCR service and its billing?
- Does Restricted Content Discovery or any other existing control stop image text from sites being matched, and is there a separate setting for this feature?
- Which file locations and file types are covered beyond Word and PowerPoint files?

<!-- rationale
risk: Medium. Text locked inside scanned images in existing files could become findable through Copilot Chat, which makes existing oversharing easier to hit; Microsoft has not said how the feature is controlled.
cost: Low. The only cost the sources show is admin time to review file access and brief users; licensing and any meter for this feature are not yet published.
impact: Medium. Anyone who searches work files through Copilot Chat on the web could see different matches, but the roadmap names no change to how the chat itself works.
-->

<!-- verifier-findings (2026-12-14, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters: first sentence / behaviour: Text inside embedded images is often the least-reviewed content in a tenant. | Found: Searched: "Copilot Chat" "least-reviewed" "scanned". Read Copilot overview, Restricted Content Discovery and OCR overview; none establishes comparative review frequency for embedded-image content. | Fix: Remove the sentence 'Text inside embedded images is often the least-reviewed content in a tenant: scanned contracts pasted into Word, screenshots of tables, photographed slides.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].governs and note; Risk assessment: Data exposure; Governance controls / applicability: Restricted Content Discovery limits discovery of selected SharePoint sites in organization-wide search and Microsoft Copilot discovery scenarios. | Found: Restricted Content Discovery helps you limit discovery of content from specific SharePoint sites, including recently interacted files, in organization-wide search results and Microsoft Copilot responses | Fix: Append: 'Microsoft documentation differs on recently interacted content: the Restricted Content Discovery page says it restricts recently interacted files, while Manage Microsoft Copilot Search describes an exception when a user owns or has recently interacted with content on a restricted site.' Cite https://learn.microsoft.com/sharepoint/restricted-content-discovery and https://learn.microsoft.com/copilot/manage/copilot-search-manage. | Source: https://learn.microsoft.com/sharepoint/restricted-content-discovery
-->
