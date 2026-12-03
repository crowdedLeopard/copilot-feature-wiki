---
title: "Word desktop: reference people from your organisation when drafting with Copilot"
slug: "m365-copilot-reference-people-from-your-enterprise-in-copilot-in-word"
roadmapId: 485722
topic: "m365-copilot"
products: ["Word","Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft plans to let Word desktop users reference people in their organisation while Copilot generates content. No feature-specific admin setting or licence is published; review fit and the existing Copilot controls."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "May CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "unknown"
  notes: "Microsoft's Copilot overview places grounding in organisational relationships with Microsoft 365 Copilot (Premium), the add-on licence, and gives Microsoft 365 Copilot (Basic) users Copilot inside Word. Which tier gets people references in Word is not yet published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["m365-copilot","word","user-profiles","microsoft-graph","group-policy"]
sources:
  - title: "Microsoft 365 Roadmap item 485722"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=485722"
    kind: "roadmap"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Use policy settings to manage privacy controls for Microsoft 365 Apps for enterprise"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    kind: "learn"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes"
    kind: "learn"
videos: []
related: ["m365-copilot-drafting-on-a-selection-includes-being-able-to-reference-files-emails-and-mee","user-profiles","m365-copilot-copilot-search-helps-you-discover-people","oversharing"]
controls:
  - governs: "Whether Copilot features, this one included, are available in Word desktop"
    scope: "user"
    ui:
      surface: "Group Policy Management"
      path: "User Configuration > Policies > Administrative Templates > Microsoft Office 2016 > Privacy > Trust Center > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    api: null
    note: "Turns off Copilot in Word, Excel, OneNote, Outlook and PowerPoint as a whole, not this feature alone. The page says the setting can also be deployed through Cloud Policy."
  - governs: "Tenant-wide switch for referencing people in Copilot in Word"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no feature-specific setting at the time of writing (December 2026)."
confidence: "low"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2025-04-05T00:30:52"
changes:
  - date: "2026-12-03"
    note: "New briefing: planned people references in Copilot in Word desktop, with the connected-experiences policy that governs Copilot in Word."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 36 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-03"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 36
  confirmed: 33
  unconfirmed: 1
  contradicted: 2
  attempts: 1
  hash: "1bf8a596f0a3bde8612374e4d99e64d3"
---

## What's changing

Microsoft plans to let users reference people from their organisation while generating content with Copilot in Word. The roadmap description reads, in full: "Users can now reference People from your enterprise while generating content in Word." Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description.

Word already lets Copilot draft from chosen references: Microsoft's 2025 release notes say users "type a forward slash (/) to pick as many as ten files, meetings, or emails for Copilot to cite while drafting". The roadmap item adds people to what can be referenced. Microsoft has not described what Copilot reads about a referenced person (profile fields, organisational relationships, or content linked to them), how a person is picked, or whether the feature is on for users when it arrives.

The roadmap record lists the item as **In development**, targeted for **May CY2025**, for General Availability on Desktop in the Worldwide (Standard Multi-Tenant) cloud. That target month has passed while the status is still In development, and the record was last modified on 5 April 2025, so treat the date as stale. No Message Center post was supplied for this item.

## Why it matters

Referencing a colleague by name turns directory and profile information into draft text. Microsoft states that Copilot "only surfaces organizational data to which individual users have at least view permissions", so the feature should not reach people data a user cannot already see. The practical effect is that profile details, reporting lines or other people context may be copied into Word documents that are later shared more widely than the directory itself is visible, so any gaps or errors in people data may become more visible.

Microsoft has not stated what happens on arrival. No source says existing Copilot behaviour in Word changes for users who do not use the new reference, so this is a capability to review and communicate rather than a change to prepare for under a deadline.

## Risk assessment

**Data exposure**
- Microsoft states Copilot accesses content and context through Microsoft Graph and only surfaces organisational data the user can at least view. What a person reference pulls in is not documented, so the exposure is people information landing in documents that are then shared; review what your user profiles hold before rollout.

**Security & identity**
- Microsoft describes no new identity, app consent or connector for this feature.

**Autonomy & actions**
- No change described: the roadmap describes referencing people while generating content in Word, and no action outside the document.

**Change & support**
- Expect questions when a colleague's details appear wrongly in a draft. Microsoft has not described which people data is used, so confirm the source before pointing users to their profile.
- The roadmap target (May CY2025) has passed without a status change, so expect the timing to move.

## Cost and licensing

**Licence.** Not yet published for this feature. The [Microsoft Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) says Microsoft 365 Copilot (Basic) "refers to users without the Copilot add-on license, but who have access to Copilot capabilities inside apps (for example, Word or Excel)", and that Microsoft 365 Copilot (Premium) adds grounding in organisational data, including "organizational relationships", through Microsoft Graph and Work IQ. It does not say which tier gets people references in Word.

**Meter.** No meter is documented for this feature at the time of writing (December 2026).

**Indirect costs.** Admin time to check user profile data quality and to brief users of Copilot in Word.

## Scope

- **Users:** people using Copilot in Word, per the roadmap; the licence tier required is not yet published.
- **Platforms:** Desktop, as the roadmap record lists it. Web and Mac are not listed on this item.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the record lists it. Government clouds are not listed on this item.
- **Release phase:** General Availability, targeted May CY2025; status In development.
- **Prerequisites:** Microsoft's privacy page says that turning off connected experiences that analyse content makes Copilot features unavailable in Word, so desktop clients where that policy is disabled will not get this feature either.

## Governance guidance

### Before rollout
- Check which users and devices have the Allow the use of connected experiences in Office that analyze content policy disabled, since Copilot in Word is unavailable there.
- Review the completeness and accuracy of user profile data that Copilot users will see when they reference colleagues.
- Decide whether your Copilot adoption material for Word users needs a line on referencing colleagues and checking people details in drafts.

### At rollout
- Watch the Microsoft 365 roadmap item and Message center for a post that states the default state, licence tier and rollout dates.
- Tell Word desktop users of Copilot that people details in drafts should be checked before a document is shared.

### After rollout
- Use Microsoft Purview or Content search to review Copilot interactions in Word where a complaint about people data in a draft arises.
- Collect support reports of wrong people details and route them to whoever owns profile data.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot features, this one included, are available in Word desktop</strong><br><small>User</small><br><small class="controls__note">Turns off Copilot in Word, Excel, OneNote, Outlook and PowerPoint as a whole, not this feature alone. The page says the setting can also be deployed through Cloud Policy.</small></td><td data-label="Admin UI"><strong>Group Policy Management</strong><br>User Configuration › Policies › Administrative Templates › Microsoft Office 2016 › Privacy › Trust Center › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch for referencing people in Copilot in Word</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no feature-specific setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The connected-experiences policy is a general control: it makes Copilot features unavailable in Word and other Office apps as a whole, not this feature alone. Microsoft's page says it can be deployed through Group Policy or Cloud Policy, and that if the policy is not configured these experiences are available to users.

Microsoft Learn documents no setting that turns people references in Copilot in Word on or off separately at the time of writing (December 2026). Copilot interactions in Word are stored, and Microsoft says admins can use Content search or Microsoft Purview to view and manage that data.

## Open questions

- Which licence tier, Microsoft 365 Copilot (Premium) or Microsoft 365 Copilot (Basic), gets people references in Word? Watch the roadmap item and the Microsoft Copilot overview page.
- What does Copilot read about a referenced person: profile fields, organisational relationships, or content linked to that person?
- Is the capability on for Word desktop users when it arrives, and is there an admin setting for it alone?
- Does it reach Word for the web and Word for Mac, and when, given that the May CY2025 target has passed?

<!-- rationale
risk: Low. Microsoft says Copilot only surfaces organisational data a user can already view, so referencing a colleague stays inside existing permissions; the main exposure is people information copied into documents.
cost: Low. The only cost the sources show is admin and communication time; which Copilot licence tier covers this feature is not yet published.
impact: Medium. Users of Copilot in Word on desktop notice a new kind of reference when drafting; nobody else is affected.
-->

<!-- verifier-findings (2026-12-03, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[0].api; Governance controls: first row, API and automation / absence: Automation for the analyze-content connected-experiences control is not yet documented. | Found: Some admins prefer to change settings directly in the registry, for example by using a script, instead of by using Group Policy or Cloud Policy. You can use the following information to configure privacy settings directly in the registry. | Fix: Replace controls[0].api null with kind 'other', call 'reg add HKCU\Software\Policies\Microsoft\office\16.0\common\privacy /v UserContentDisabled /t REG_DWORD /d 2 /f', and docs https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls#control-privacy-settings-by-editing-the-registry. Add to the row note: 'Registry automation applies to the current user; Microsoft documents UserContentDisabled values 1=Enabled and 2=Disabled.' Command syntax is documented at https://learn.microsoft.com/windows-server/administration/windows-commands/reg-add. | Source: https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls
- [unsupported, major] Why it matters: opening sentence; Governance guidance: Before rollout / behaviour: Referencing a colleague by name turns directory and profile information into draft text. | Found: Searched: 'Copilot Word reference people enterprise drafting people picker', 'Copilot Word reference people drafting licensing prerequisites organizational data'; opened overview and privacy. The roadmap names people references, not directory or profile fields. | Fix: Replace the opening sentence with 'Referencing a colleague could bring people-related context into draft text; Microsoft has not identified which information this feature uses.' In Before rollout replace 'that Copilot users will see when they reference colleagues' with 'in case the feature uses it'.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model and notes; summary; Cost and licensing; Scope; rationale: cost / licensing: Licensing is unknown because Microsoft has not identified which Copilot tier receives people references in Word. | Found: Searched: 'Copilot Word reference people drafting licensing prerequisites organizational data'; opened Copilot overview and copilot-license-options. These give product entitlements but do not name this feature or its tier. | Fix: Set licensing.model to 'included' for a new option inside the already licensed product, while retaining the explicit uncertainty over the required tier. Use notes: 'Microsoft documents Word capabilities in Microsoft 365 Copilot (Basic) and organisational grounding in Microsoft 365 Copilot (Premium). Which tier includes people references in Word is not yet published.' Retain the cited Copilot overview.
- [supported, minor] What's changing: chosen references / behaviour: The 2025 release notes describe typing a slash to select as many as ten files, meetings or emails while drafting in Word. | Found: Type a forward slash (/) to pick as many as ten files, meetings, or emails for Copilot to cite while drafting your document. The release started with 10 chosen references but is expanding to support up to 20. | Fix: After the quotation add: 'The same release note says this started with 10 references and is expanding to support up to 20.' This preserves the historical quotation without implying ten remains the current ceiling. | Source: https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes#june-10,-2025
- [contradicted, minor] Governance guidance: After rollout; controls / consistency: The governance checklist's Content search or Microsoft Purview review control is represented in the controls table. | Found: Checklist: 'Use Microsoft Purview or Content search to review Copilot interactions in Word'. The table contains only connected-experiences availability and a feature-specific tenant switch. | Fix: Remove the After rollout checklist bullet beginning 'Use Microsoft Purview or Content search'. The documented capability may remain in the Governance controls prose; no new control row is requested.
-->
