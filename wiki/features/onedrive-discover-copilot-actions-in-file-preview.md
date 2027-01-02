---
title: "OneDrive and SharePoint: suggested Copilot prompts in the web file preview"
slug: "onedrive-discover-copilot-actions-in-file-preview"
roadmapId: 559481
topic: "modern-work"
products: ["OneDrive","SharePoint"]
summary: "Previewing a file in OneDrive or SharePoint on the web now shows ready-made Copilot prompts, such as summarising a document or generating FAQs, beside the Copilot button. Launched; Microsoft documents no admin setting for the prompts."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "April CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "none"
licensing:
  model: "included"
  notes: "Microsoft documents a Microsoft 365 Copilot licence as a prerequisite for using Copilot in OneDrive and SharePoint. No separate entitlement for these suggested prompts is documented."
audiences: ["m365-admin","service-owner","change-adoption","end-user"]
tags: ["onedrive","sharepoint","m365-copilot","copilot","adoption","user-experience"]
sources:
  - title: "Microsoft 365 Roadmap 559481"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=559481"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/copilot/release-notes"
    kind: "learn"
  - title: "Microsoft Copilot"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot"
    kind: "learn"
  - title: "Set-SPOTenant"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    kind: "learn"
  - title: "Get started with Copilot in OneDrive"
    url: "https://support.microsoft.com/office/get-started-with-copilot-in-onedrive-7fc81e10-e0cf-4da8-af2e-9876a2770e5d"
    kind: "docs"
  - title: "Frequently asked questions about Copilot in OneDrive"
    url: "https://support.microsoft.com/office/frequently-asked-questions-about-copilot-in-onedrive-1bd55d10-7c46-417c-ab3d-e9c7be346947"
    kind: "docs"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
videos: []
related: ["m365-copilot-floating-copilot-icon-in-file-previewer-for-onedrive","m365-copilot-floating-copilot-button-in-onedrive","onedrive-improved-capabilities-for-files-with-copilot-in-onedrive-web","microsoft-copilot-microsoft-m365-review-pdfs-using-copilot-context-menu-and-ai-actions"]
controls:
  - governs: "Whether suggested Copilot prompts appear in the OneDrive and SharePoint web file preview"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin setting or PowerShell parameter for the suggested prompts at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-05-04T23:00:45"
changes:
  - date: "2026-12-11"
    note: "New briefing: suggested Copilot prompts in the OneDrive and SharePoint web file preview, launched; no admin setting or licence published."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 39 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-11"
    note: "Corrected: licensing now cites the documented Microsoft 365 Copilot licence prerequisite for Copilot in OneDrive and SharePoint; added Copilot activity history storage and the service plan that turns off Copilot in both products."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 45 statements confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 48 statements confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 52 statements confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 49 statements confirmed"
version: 2
verification:
  status: "verified"
  date: "2027-01-02"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 49
  confirmed: 49
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "dc4944a9d05bacefc6b7b100eeee7aa3"
---

## What's changing

When someone previews a file in OneDrive or SharePoint on the web, ready-to-use Copilot prompts now appear beside the Copilot button, so they can ask for a summary or an FAQ without writing a prompt. The roadmap item gives summarising documents and generating FAQs as examples.

Microsoft's Microsoft 365 Copilot release notes for May 19, 2026 list the change as **Discover Copilot actions in OneDrive file preview** (Web): "When previewing a file, users now see suggested Copilot prompts—such as summarizing documents or generating FAQs—next to the Copilot button." The note's examples are selecting a suggested summary prompt, generating FAQs from a policy or procedure file, and extracting key points from a PDF. The release note names OneDrive only; the roadmap item names both OneDrive and SharePoint.

The roadmap item is **Launched**, with a target of April CY2026, in General Availability for Worldwide (Standard Multi-Tenant) on the web. A separate change, the floating Copilot button in the file previewer (roadmap 513432, in the release notes for July 29, 2026), moves the button to the bottom-right corner and "offers prompts tailored to the file type"; see [/features/m365-copilot-floating-copilot-icon-in-file-previewer-for-onedrive/](/features/m365-copilot-floating-copilot-icon-in-file-previewer-for-onedrive/).

## Why it matters

This is an adoption change rather than a new capability: Microsoft's stated reason is that "Many users are unsure what to ask Copilot", and the prompts help users get started without writing their own requests. Expect more Copilot use on documents in OneDrive and SharePoint, and more summaries and FAQs drawn from policy and procedure files circulating as if they were authoritative.

The release note describes the prompts as something users now see when previewing a file, and neither it nor the roadmap item names an admin step, so no action is needed for them to appear. Microsoft Learn documents no setting that hides the prompts separately from Copilot at the time of writing (December 2026), so the practical work is telling users and the service desk what they are.

## Risk assessment

**Data exposure**
- The prompts act on the file being previewed: the release note's examples are summarising a document, generating FAQs from a policy or procedure file and extracting key points from a PDF. Microsoft documents that prompts and responses are stored as Copilot activity history ([Data, Privacy, and Security for Microsoft Copilot](https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy)); whether these actions also create a new file is an open question.

**Security & identity**
- Neither the roadmap item nor the release note describes a new permission, connection or identity for the prompts.

**Autonomy & actions**
- The release note describes prompts a user selects. Neither source describes Copilot acting on a file without the user choosing a prompt.

**Change & support**
- Users will see new suggestions beside the Copilot button in the web previewer. The floating button change (roadmap 513432) also surfaces file-type prompts in the same previewer, so expect service desk calls that mix the two.
- No setting specifically for these suggested prompts is documented. Microsoft documents disabling Copilot through the Microsoft Copilot for SharePoint service plan; that disables Copilot in both OneDrive and SharePoint, not just the suggestions ([Frequently asked questions about Copilot in OneDrive](https://support.microsoft.com/office/frequently-asked-questions-about-copilot-in-onedrive-1bd55d10-7c46-417c-ab3d-e9c7be346947)).

## Cost and licensing

Microsoft documents a Microsoft 365 Copilot licence as a prerequisite for using Copilot in OneDrive and SharePoint: "You need a Microsoft 365 Copilot license to use Copilot in OneDrive and SharePoint" ([Get started with Copilot in OneDrive](https://support.microsoft.com/office/get-started-with-copilot-in-onedrive-7fc81e10-e0cf-4da8-af2e-9876a2770e5d)). No separate entitlement for these suggested prompts is documented. The roadmap item and the Microsoft 365 Copilot release notes name no licence, meter or charge for them. The Microsoft Copilot service description lists **Copilot in SharePoint** and **SharePoint agents** under "Copilot in SharePoint & OneDrive", but has no row for Copilot in OneDrive or the file previewer.

The cost the sources show is indirect: time to update adoption material and brief the service desk. Whether users without a Microsoft 365 Copilot licence see the prompts is not yet published.

## Scope

- **Users:** people who preview files in OneDrive or SharePoint on the web and see the Copilot button there. Microsoft documents a Microsoft 365 Copilot licence for using Copilot in OneDrive and SharePoint; whether unlicensed users see these particular suggestions is not explicitly stated.
- **Products and platforms:** OneDrive and SharePoint, Web, as the roadmap record lists them; the release note names OneDrive only.
- **Clouds:** Worldwide (Standard Multi-Tenant) on the roadmap record. US Government clouds are not listed on the record.
- **Release phase:** General Availability, status Launched, target April CY2026.
- **Roles:** Microsoft documents no admin role or setting for the prompts.

## Governance guidance

### Before rollout
- Confirm, with a test account in each licence group you run, whether the Copilot button and its suggested prompts appear in the OneDrive and SharePoint web previewer, because Microsoft has not published whether users without a Microsoft 365 Copilot licence see them.
- Brief the service desk that the prompts are a launched Microsoft change listed in the Microsoft 365 Copilot release notes for May 19, 2026, and that Microsoft Learn documents no admin setting that hides them.

### At rollout
- Add the summarise, generate FAQs and extract key points prompts to Copilot adoption material, with an example on a document from your own library.
- Tell users to check a generated summary or FAQ against the source file before sharing it, especially for policy and procedure documents.

### After rollout
- Watch Message center and the Microsoft 365 Copilot release notes for an admin setting for the prompts or a change in which files show them.
- Record service desk questions about the previewer's Copilot prompts and the floating Copilot button separately, so feedback reaches the right change.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether suggested Copilot prompts appear in the OneDrive and SharePoint web file preview</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin setting or PowerShell parameter for the suggested prompts at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin centre setting and no PowerShell parameter that turns the suggested prompts off separately from Copilot at the time of writing (December 2026). The file preview parameters of `Set-SPOTenant` (`FilePreviewAllowedDomainList`, `IsFilePreviewDomainRestrictionEnabled`) govern which domains the file preview viewer loads content from, not Copilot or its prompts. No admin role is documented for the feature.

## Open questions

- Do users without a Microsoft 365 Copilot licence see the suggested prompts, for example with Copilot Chat access? Microsoft does document that using Copilot in OneDrive and SharePoint requires a Microsoft 365 Copilot licence. Watch the Microsoft Copilot service description and the release notes.
- Does the change apply to the SharePoint web previewer as the roadmap item states, given that the release note names only OneDrive?
- Does a prompt such as generating FAQs also create a new file in the user's OneDrive, in addition to the Copilot activity history Microsoft documents?
- Will Microsoft add a setting that hides the suggested prompts without turning off Copilot in the previewer? Watch Message center.

<!-- rationale
risk: Low. The change adds suggested prompts beside an existing Copilot button; Microsoft describes them summarising, generating FAQs from and extracting key points from the file being previewed.
cost: Low. Microsoft documents a Microsoft 365 Copilot licence as a prerequisite for Copilot in OneDrive and SharePoint, with no separate entitlement for these prompts; the other cost the sources show is time to brief users and the service desk.
impact: Medium. People who preview files in OneDrive or SharePoint on the web and already see the Copilot button notice new prompt suggestions; administrators have nothing new to configure.
-->
