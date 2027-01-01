---
title: "Copilot Notebooks: add web links as references"
slug: "m365-copilot-web-link-as-a-reference-in-copilot-notebooks"
roadmapId: 516040
topic: "m365-copilot"
products: ["Microsoft 365 app","Microsoft Copilot (Microsoft 365)"]
summary: "Users of Copilot Notebooks on the web can paste a web link as a notebook reference so Copilot works with that content. Launched for Worldwide. No link-specific admin switch is documented; decide whether the notebook-wide policy is enough."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "May CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "act-now"
licensing:
  model: "included"
  notes: "Comes with Copilot Notebooks. Microsoft's requirements page names the Microsoft Copilot licence in its summary table and the Microsoft Copilot or Copilot Chat licence in its licence section; the preview Tenant Configuration Management reference says Notebooks require a Microsoft 365 Copilot license. Nothing link-specific is published."
audiences: ["m365-admin","security","change-adoption"]
tags: ["copilot-notebooks","m365-copilot","microsoft-copilot-app","cloud-policy","web-search"]
sources:
  - title: "Microsoft 365 Roadmap 516040"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=516040"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Admin policies for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    kind: "learn"
  - title: "Requirements for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements"
    kind: "learn"
  - title: "Summary of governance, lifecycle, and compliance capabilities for Copilot Pages and Copilot Notebooks"
    url: "https://learn.microsoft.com/microsoft-365/loop/cpcn-compliance-summary"
    kind: "learn"
  - title: "Grant access to Copilot Pages, Copilot Notebooks, and Loop containers"
    url: "https://learn.microsoft.com/microsoft-365/loop/grant-access"
    kind: "learn"
  - title: "Supported Copilot resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-copilot-resources"
    kind: "learn"
  - title: "Supported resources for remediation and applyOnce (preview)"
    url: "https://learn.microsoft.com/graph/utcm-remediation-applyonce-resources"
    kind: "learn"
  - title: "Data, privacy, and security for web search in Microsoft Copilot and Microsoft Copilot Chat"
    url: "https://learn.microsoft.com/copilot/plan/manage-public-web-access"
    kind: "learn"
  - title: "Whether users can create and view Copilot Notebooks, and so add web links to them (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    kind: "learn"
videos: []
related: ["copilot-notebooks","web-search","m365-copilot-outlook-emails-in-copilot-notebooks","m365-copilot-reference-webpages-when-creating-a-presentation-with-agent-mode-in-powerpoint","cloud-policy"]
controls:
  - governs: "Whether users can create and view Copilot Notebooks, and so add web links to them"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Create and view Copilot Pages and Copilot Notebooks"
      docs: "https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration"
    api:
      kind: "graph"
      call: "POST /beta/admin/configurationManagement/configurationMonitors"
      docs: "https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta"
    note: "Turns off all of Copilot Notebooks, not web links alone. API is preview: the request body sets mode to applyOnce with a baseline for microsoft.copilot.copilotpagesnotebooks; tenant-level policy only; AI Administrator."
  - governs: "Separate switch for web-link references in Copilot Notebooks"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting that blocks web links while leaving Copilot Notebooks on (December 2026)."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2026-06-30T22:57:58"
changes:
  - date: "2026-12-03"
    note: "New briefing: web links as Copilot Notebook references, with the notebook-wide Cloud Policy control and its preview Graph route."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 52 statements not yet confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 53 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 55 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 50 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 50
  confirmed: 48
  unconfirmed: 1
  contradicted: 1
  attempts: 0
  hash: "86145fcec9ddd7b3f1ab9485bb7f337f"
---

## What's changing

Users can now add a web link as a reference in a Copilot Notebook, so that Copilot can use that web content alongside the notebook's other references. Microsoft's release notes describe the steps as opening a notebook, adding a reference, pasting a web link as a source, and then using Copilot with the added reference.

The release notes describe web links as a new kind of notebook reference, and Microsoft documents no setting for them beyond the notebook-wide policy. That Cloud Policy setting, **Create and view Copilot Pages and Copilot Notebooks** makes notebooks available to users when it is left **Not configured**, and each user decides whether to add a link. Microsoft Learn does not describe how a linked page is retrieved or which kinds of link are accepted.

The roadmap item is **Launched**, General Availability, for the Worldwide (Standard Multi-Tenant) cloud on the Web platform, with a target of May CY2026. The Microsoft 365 Copilot release notes list it among updates released between October 13, 2026, and October 27, 2026, so the record's target and the release-notes date differ.

## Why it matters

Microsoft's release notes say notebook references previously did not include web links; now a user can give Copilot a web page as notebook context. For a tenant that has turned web search in Copilot off with the **Allow web search in Copilot** policy, the open question is whether that decision also covers links pasted into a notebook: Microsoft has not said, and the policy's page describes it as applying to Microsoft Copilot and Microsoft Copilot Chat.

If nobody acts, users who already have Copilot Notebooks can add web links. The only documented admin control is the notebook-wide policy, which turns off all of Copilot Notebooks for the users in its scope, not web links alone. Expect the decision to be about communication and acceptable use rather than a switch.

## Risk assessment

**Data exposure**
- A pasted link brings outside content into the notebook context Copilot answers from. Microsoft has not documented whether the URL or the user's prompt is sent to Bing when the link is read, so confirm before relying on the web search policy as the boundary.
- Microsoft's notebook guidance lists references as kept in their original source location, not in the notebook's SharePoint Embedded container. For a web link that is a website the organisation may not control; confirm whether Copilot reads the page again each time it is used.

**Security & identity**
- Conditional Access applies to Copilot Notebooks only at the level of the whole Microsoft Copilot app. Microsoft has not said whether links to pages behind a sign-in can be added or read.

**Autonomy & actions**
- No change: the release notes describe a user pasting a link and then using Copilot with it; no autonomous action is described.

**Change & support**
- Tenants that turned web search off should expect questions about whether notebook web links are covered until Microsoft says. A change to the notebook policy can take up to 90 minutes to apply, or up to 24 hours where no policy configuration existed before.

## Cost and licensing

Copilot Notebooks need a licence: the [requirements page](https://learn.microsoft.com/microsoft-365/loop/cpcn-requirements) lists **Microsoft Copilot license** in its summary table and says in its licence section that users need the Microsoft Copilot or Copilot Chat license. The preview [Tenant Configuration Management reference](https://learn.microsoft.com/graph/utcm-copilot-resources#copilotpagesnotebooks-resource-type) says Copilot Notebooks also require a Microsoft 365 Copilot license. The two pages differ, so check which licences your notebook users hold.

The requirements page publishes no separate licence, meter or charge for web-link references. Notebook storage counts against the organisation's SharePoint quota; Microsoft lists references as kept in their original location. The indirect cost is the time to decide and communicate whether web links fit your acceptable-use rules.

## Scope

- **Users:** people who can use Copilot Notebooks, which the requirements page ties to the licences named under Cost and licensing.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platforms:** Web, as the roadmap record lists.
- **Roles:** the notebook policy is set in Cloud Policy; applying it through the preview Tenant Configuration Management API needs AI Administrator for the signed-in user.
- **Prerequisites:** Copilot Notebooks must be available to the user; where the organisation has disabled OneDrive creation for someone, they can't create Copilot Notebooks whatever the policy says.

## Governance guidance

### Before rollout
- Check which users the **Create and view Copilot Pages and Copilot Notebooks** policy leaves enabled in Cloud Policy, since they can add web links now.
- Decide whether web content in notebooks is acceptable for those users, and record the decision in your Copilot acceptable-use guidance.
- Confirm with Microsoft whether the **Allow web search in Copilot** policy governs web links in notebooks before telling stakeholders that web grounding is off.

### At rollout
- Tell notebook users that a linked web page becomes context for Copilot, and that its content is outside the organisation's control.
- Set the notebook policy to **Disabled** for groups that must not use Copilot Notebooks at all, using the two-group priority pattern Microsoft documents for a subset of users.

### After rollout
- Search Purview audit for notebook activity (`.pod` files) to see how notebooks are used; Microsoft documents no audit event specific to adding a web link.
- Watch the Microsoft 365 Copilot release notes and Message center for a link-specific control or a statement on web search policy coverage.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can create and view Copilot Notebooks, and so add web links to them</strong><br><small>Group</small><br><small class="controls__note">Turns off all of Copilot Notebooks, not web links alone. API is preview: the request body sets mode to applyOnce with a baseline for microsoft.copilot.copilotpagesnotebooks; tenant-level policy only; AI Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › policy configuration › Choose the scope › Configure Settings › Create and view Copilot Pages and Copilot Notebooks <a href="https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/admin/configurationManagement/configurationMonitors</code> <a href="https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for web-link references in Copilot Notebooks</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting that blocks web links while leaving Copilot Notebooks on (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The notebook policy is all-or-nothing for Copilot Notebooks: disabling it hides the Notebooks module, stops new notebooks being created and stops notebook sharing links working, but existing notebooks aren't deleted. Microsoft Learn documents no setting that allows notebooks while blocking web-link references (December 2026).

The Tenant Configuration Management route is in preview through Microsoft Graph beta, works only where the setting is in a tenant-level policy in the Microsoft 365 Apps admin center (not a group-level one), and needs AI Administrator for the signed-in user. The **Allow web search in Copilot** policy governs web search in Microsoft Copilot and Microsoft Copilot Chat; Microsoft has not stated whether it applies to web links added to a notebook, so it is not listed as a control for this feature. See [/concepts/web-search/](/concepts/web-search/) and [/concepts/copilot-notebooks/](/concepts/copilot-notebooks/).

## Open questions

- Does the **Allow web search in Copilot** policy, or a user's **Web content** toggle, stop users adding or using web links in Copilot Notebooks? Watch the web search data and privacy page on Learn.
- Which service fetches a linked page, and is the URL or any prompt text sent to Bing? Watch the Copilot Notebooks admin pages.
- Can users link pages that need sign-in, such as intranet sites, and whose identity is used to read them?
- Is the linked content copied into the notebook at the time it is added, or read again each time Copilot uses it?
- Will Microsoft add a Cloud Policy setting for web-link references separate from the notebook-wide policy? Watch Message center.

<!-- rationale
risk: Medium. Users can bring outside web content into Copilot's notebook context with no admin step, and Microsoft documents no setting that governs web links separately from Copilot Notebooks as a whole.
cost: Low. Web links are a reference type inside Copilot Notebooks, which the requirements page ties to a Microsoft Copilot licence; no separate charge for web links is published, so the cost is admin and communication time.
impact: Medium. Noticed by people who use Copilot Notebooks on the web and choose to add a link, plus the administrators and security staff who answer for what Copilot is grounded on.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Governance guidance: At rollout / behaviour: A linked web page's content is outside the organisation's control. | Found: Searched: "Copilot Notebooks" "web links" "outside" "control". Read release-notes and grant-access; they establish web references and original source locations, not that every linked website is outside the organisation's control. | Fix: Replace the first At rollout bullet with: 'Tell notebook users that a linked web page becomes context for Copilot.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls table / admin-path: The notebook policy is at Microsoft 365 Apps admin center > Customization > Policy Management > policy configuration > Choose the scope > Configure Settings > Create and view Copilot Pages and Copilot Notebooks. | Found: Select Customization from the left pane. Select Policy Management. Create a new policy configuration or edit an existing one. From the Choose the scope dropdown list ... In Configure Settings ... Create and view Copilot Pages and Copilot Notebooks | Fix: Add https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy to sources; it identifies https://config.office.com as the Microsoft 365 Apps admin center. Keep the path unchanged. | Source: https://learn.microsoft.com/microsoft-365/loop/cpcn-admin-configuration
- [supported, minor] controls[0].api; Governance controls table / command: POST /beta/admin/configurationManagement/configurationMonitors can apply a notebook policy baseline once. | Found: POST https://graph.microsoft.com/beta/admin/configurationManagement/configurationMonitors. An active applyOnce monitor runs in the background on behalf of the signed-in administrator and then becomes inactive. | Fix: Append to controls[0].note and its rendered counterpart: 'The baseline resource sets properties.value to "0" to disable or "1" to enable.' This property is documented at https://learn.microsoft.com/graph/utcm-copilot-resources#copilotpagesnotebooks-resource-type. | Source: https://learn.microsoft.com/graph/api/configurationmanagement-post-configurationmonitors?view=graph-rest-beta
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: The governance checklist's instruction to search Purview audit has no corresponding controls-table row. | Found: Checklist: 'Search Purview audit for notebook activity (`.pod` files)'. Table rows: notebook creation/viewing policy; separate switch for web-link references. | Fix: Remove the After rollout bullet beginning 'Search Purview audit for notebook activity'; it names a control absent from the table.
-->
