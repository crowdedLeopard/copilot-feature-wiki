---
title: "Copilot in Word for the web: drafts take emails and meetings into account without the user referencing them"
slug: "m365-copilot-copilot-takes-emails-and-meetings-into-account-while-drafting-content-in-word"
roadmapId: 405753
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)","Word"]
summary: "Microsoft plans for Copilot in Word for the web to use a user's emails and meetings as context when drafting, without the user picking them. People and chats still need explicit references. Check Purview DLP coverage before it lands."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "March CY2025"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's Copilot overview lists grounding in organisational data (emails, files, meetings) as part of Microsoft 365 Copilot (Premium), the add-on licensed experience. Microsoft has published no licensing specific to this Word change."
audiences: ["m365-admin","compliance","security","change-adoption"]
tags: ["m365-copilot","word","dlp","sensitivity-labels","oversharing","purview","licensing"]
sources:
  - title: "Microsoft 365 Roadmap item 405753"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=405753"
    kind: "roadmap"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "License options for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/copilot-license-options"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/microsoft-365/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Learn about using Microsoft Purview Data Loss Prevention to protect interactions with Microsoft 365 Copilot, Copilot Chat, and Cowork"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes"
    kind: "learn"
  - title: "What's new in Microsoft 365 Copilot in Word at Ignite 2024"
    url: "https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/what%E2%80%99s-new-in-microsoft-365-copilot-in-word-at-ignite-2024/4303448"
    kind: "blog"
  - title: "Which users hold a Microsoft 365 Copilot licence, which includes grounding in emails and meetings (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a Microsoft 365 Copilot licence, which includes grounding in emails and meetings (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
  - title: "Which labelled files and emails Copilot may not process, including in Copilot in Word (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    kind: "learn"
videos: []
related: ["m365-copilot-drafting-on-a-selection-includes-being-able-to-reference-files-emails-and-mee","microsoft-purview-data-loss-prevention-to-restrict-processing-external-emails-in-m365-copi","oversharing","sensitivity-labels","m365-copilot-current-web-content-included-when-drafting-with-copilot-in-word"]
controls:
  - governs: "Whether this automatic email and meeting context can be turned off on its own in Word"
    scope: "tenant"
    ui: null
    api: null
    note: "Not documented at the time of writing (December 2026). Draft with Copilot itself is not affected by this row."
  - governs: "Which users hold a Microsoft 365 Copilot licence, which includes grounding in emails and meetings"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Needs at least License Administrator or User Administrator. Governs the whole licensed Copilot experience, not this Word behaviour alone."
  - governs: "Which labelled files and emails Copilot may not process, including in Copilot in Word"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork"
      docs: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    api:
      kind: "powershell"
      call: "New-DLPComplianceRule -Name \"Copilot Rule\" -Policy \"Copilot Policy\" -AdvancedRule $advrule -RestrictAccess @(@{setting=\"ExcludeContentProcessing\";value=\"Block\"})"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    note: "Add a rule with Content contains > Sensitivity labels and the action Prevent Copilot and Cowork from processing content. Covers emails sent on or after 1 January 2025; calendar invites aren't supported."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2025-03-04T00:30:04"
changes:
  - date: "2026-12-03"
    note: "New briefing: planned automatic use of emails and meetings when drafting in Word for the web, with the licence and Purview DLP controls that apply."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 52 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 74 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-05"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 74
  confirmed: 70
  unconfirmed: 2
  contradicted: 2
  attempts: 1
  hash: "4860d55a552a1c56bc89ee1a10972e26"
---

## What's changing

Microsoft plans to let Copilot in Word use a user's emails and meetings as context when it drafts content, so that the user no longer has to reference them by hand. The roadmap item states: "You will no longer need to reference certain types of organizational data for Copilot to generate contextually relevant content. People and chats will still need to be referenced explicitly."

Microsoft Learn does not describe this feature yet. What follows about its behaviour is the roadmap's description. The item does not say which emails or meetings Copilot selects, whether the user sees or can remove them before the draft is written, or whether the behaviour is on by default. Microsoft has not stated what happens on arrival. Today, users can attach files, emails and meetings as references in Draft with Copilot ([2025 Microsoft 365 Copilot release notes](https://learn.microsoft.com/microsoft-365/copilot/previous-year-release-notes)). Microsoft's Ignite 2024 Word blog also described a related step in which Copilot looks for related files, emails and meetings that might be useful as sources.

The roadmap item is **In development** for Worldwide (Standard Multi-Tenant), web platform, General Availability release phase, with a target of **March CY2025**. The record was last modified in March 2025. That target is now well past and the item has not moved to Rolling out, so treat the date as out of date and watch the item and Message center for a new one.

## Why it matters

Today the user decides which emails and meetings a Word draft is built from. Under this change Copilot would make that choice, so content from a mailbox or meeting can appear in a document the user later shares more widely than the original email or meeting was. Copilot only surfaces organisational data the user can at least view, so this does not widen access. It does widen what reaches a document without a deliberate choice.

Microsoft has not stated whether this arrives on by default. No source says existing Draft with Copilot behaviour stays as it is, so plan as if licensed users will get it. The controls you have today are general ones: who holds a Microsoft 365 Copilot licence, and Purview data loss prevention (DLP) policies that stop Copilot processing labelled files and emails. Check those before Microsoft gives a new date.

## Risk assessment

**Data exposure**
- Copilot would draw on emails and meetings the user did not pick. Content from a confidential thread could end up in a draft that is then shared. A DLP policy for the Microsoft Copilot location with a **Sensitivity labels** condition stops Copilot using labelled items, and Microsoft's page says this covers Copilot in Word. Excluded items can still appear in the response's citations.
- That DLP coverage applies to emails sent on or after 1 January 2025. Calendar invites aren't supported, so labelled meeting invitations are not excluded this way.
- The same policy location offers an **Email is received from > External users** condition, in preview, that keeps external email out of Copilot grounding.

**Security & identity**
- No change in identity: Microsoft states that Copilot only surfaces organisational data to which individual users have at least view permissions. Oversharing of mailboxes or meeting content through delegated access becomes more visible, not wider.

**Autonomy & actions**
- Copilot chooses its sources but only writes into the user's document. The roadmap describes no sending, scheduling or other action.

**Change & support**
- Users may not know why a draft mentions a meeting or email they did not reference. Expect questions to the help desk, especially where a DLP policy silently drops items.
- The roadmap target (March CY2025) has passed while the item is still In development, so the arrival date is unclear.

## Cost and licensing

**Licence.** The [Microsoft Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) describes Microsoft 365 Copilot (Premium) as the full add-on licensed experience, and lists grounding responses in organisational data (emails, files, meetings, calendars, teams, or organisational relationships) among what it adds. Users without the add-on get Microsoft 365 Copilot (Basic) in apps such as Word, which the same page describes as letting them draft, rewrite and summarise documents. Microsoft has not said whether this automatic email and meeting context reaches Basic users. [License options for Microsoft Copilot](https://learn.microsoft.com/copilot/plan/copilot-license-options) states that Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible commercial, US Government and education plans.

**Meter.** None is documented for this feature at the time of writing (December 2026).

**Indirect costs.** The [Microsoft Purview service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description) lists Purview DLP to restrict Copilot from processing files and emails as included in Microsoft 365 E5/A5 (and related Purview suites) and Office 365 E5/A5. It is not included in Microsoft 365 Business plans, Microsoft 365 E3 or Office 365 E3. Add admin time to review DLP policies and brief users.

**Not yet published.** Licensing specific to this Word change.

## Scope

- **Users:** the roadmap does not name a licence. Grounding in emails and meetings is described as part of Microsoft 365 Copilot (Premium).
- **Data:** emails and meetings, as the roadmap states. People and chats still need explicit references.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the record lists. No US Government clouds are listed on the record.
- **Platforms:** Web (Word for the web), as the record lists.
- **Roles:** assigning licences needs at least License Administrator or User Administrator. Creating or editing a DLP policy for the Microsoft Copilot location needs one of the roles the Purview page lists, including Purview Data Security AI Admin, Purview Compliance Administrator and Microsoft Entra AI Admin.
- **Rollout:** In development, target March CY2025. No Message Center post was supplied with this item.

## Governance guidance

### Before rollout
- List who holds a Microsoft 365 Copilot licence (Microsoft 365 admin center > Billing > Licenses) so you know which Word for the web users would get this behaviour.
- Check whether a Purview DLP policy for the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location already excludes your most sensitive labels. If not, have a Purview Data Security AI Admin create one in simulation first.
- Confirm the tenant holds the E5-level licensing that the Purview service description lists for DLP that restricts Copilot from processing files and emails.
- Tell meeting owners that labelled calendar invites are not covered by that DLP policy.

### At rollout
- Watch the roadmap item and Message center for a new date and for whether the behaviour is on by default.
- Brief Word users that drafts may now draw on their emails and meetings, and that they should check sources before sharing a draft.
- Test drafting in Word for the web with a pilot user whose mailbox contains labelled mail, and confirm the DLP policy keeps it out.

### After rollout
- Review DLP activity for the Copilot location to see which items Copilot was stopped from processing.
- Collect help desk questions about unexpected content in drafts and adjust user guidance.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether this automatic email and meeting context can be turned off on its own in Word</strong><br><small>Tenant</small><br><small class="controls__note">Not documented at the time of writing (December 2026). Draft with Copilot itself is not affected by this row.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users hold a Microsoft 365 Copilot licence, which includes grounding in emails and meetings</strong><br><small>User</small><br><small class="controls__note">Needs at least License Administrator or User Administrator. Governs the whole licensed Copilot experience, not this Word behaviour alone.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which labelled files and emails Copilot may not process, including in Copilot in Word</strong><br><small>Tenant</small><br><small class="controls__note">Add a rule with Content contains &gt; Sensitivity labels and the action Prevent Copilot and Cowork from processing content. Covers emails sent on or after 1 January 2025; calendar invites aren't supported.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › + Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DLPComplianceRule -Name &quot;Copilot Rule&quot; -Policy &quot;Copilot Policy&quot; -AdvancedRule $advrule -RestrictAccess @(@{setting=&quot;ExcludeContentProcessing&quot;;value=&quot;Block&quot;})</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns off only this automatic email and meeting context in Word while leaving Draft with Copilot on (December 2026). The Copilot overview says Work IQ can be turned on or off, and that with it off responses aren't enriched with emails, files or meetings. It does not say who sets this or whether it applies to drafting in Word.

The DLP row stops Copilot using the content of labelled files and emails. It does not stop Copilot from citing them, and Microsoft's page says calendar invites aren't supported. In Word the policy is evaluated when the file is opened. The **Email is received from > External users** condition (preview) sits in the same policy location. Microsoft's page says it applies to Microsoft 365 Copilot and Copilot Chat. See [Learn about DLP for Microsoft 365 Copilot](https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about).

The privacy control for connected experiences that analyse content turns off Copilot features in Word altogether. Microsoft's page says this applies to the current apps on Windows, Mac, iOS and Android, and does not list the web.

## Open questions

- Will Copilot in Word for the web use emails and meetings automatically by default, or will the user or an admin opt in? Watch the roadmap item and Message center.
- Which meeting content does Copilot use (invitation, chat, transcript or recap), and how does that interact with DLP, given that calendar invites aren't supported by DLP for Copilot?
- Will the user see, and be able to remove, the emails and meetings Copilot chose before the draft is written?
- Does this behaviour reach Microsoft 365 Copilot (Basic) users, or only users with a Microsoft 365 Copilot licence?
- Is there a new target date, given that March CY2025 has passed and the item is still In development?

<!-- rationale
risk: Medium. Copilot would pull mailbox and meeting content into drafts that the user did not choose. Existing permissions and Purview DLP for Copilot cover this, but no switch for this behaviour alone is documented.
cost: Low. Grounding in emails and meetings is part of the Microsoft 365 Copilot (Premium) licensed experience. The new cost shown is admin time, plus E5-level licensing if you want DLP to keep labelled emails out of Copilot.
impact: Medium. Users with a Microsoft 365 Copilot licence who draft in Word for the web would notice different, more personal drafts. Admins and compliance teams need to check what those drafts can draw on.
-->

<!-- verifier-findings (2026-12-05, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Security & identity / behaviour: This Word change makes overshared mailbox or meeting content available through delegated access more visible. | Found: Searched: Word Copilot delegated mailbox. Read privacy, roadmap, release notes and requirements excerpts. Requirements permit delegated mailbox use generally, qualified by app, licence and tenant; none establishes this Word change's delegated-source behaviour. | Fix: Remove 'Oversharing of mailboxes or meeting content through delegated access becomes more visible, not wider.' Retain the preceding statement about existing view permissions.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Writing into the user's document is the only action this feature performs. | Found: Searched: Copilot in Word drafting content email meeting grounding automatic context Microsoft 365 roadmap; Draft add content Copilot Word references user selects emails meetings sources keep discard. Read record, release notes, privacy and Ignite blog; no exhaustive action boundary is stated. | Fix: Remove 'Copilot chooses its sources but only writes into the user's document.' Retain 'The roadmap describes no sending, scheduling or other action.'
- [contradicted, blocker] Governance controls / applicability: Microsoft has not confirmed whether the general Work IQ grounding control applies to drafting in Word. | Found: For Microsoft 365 Copilot licensed users, Work IQ is available in all Microsoft 365 Copilot experiences and agents. | Fix: Remove 'or whether it applies to drafting in Word' from 'It does not say who sets this or whether it applies to drafting in Word.' Keep 'It does not say who sets this.' The general grounding behaviour in the cited Copilot overview and the all-experiences scope at https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq cover the licensed Word experience; this does not establish a dedicated switch for this change alone. | Source: https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].ui; Governance controls table / admin-path: The printed Purview path reaches the Copilot DLP policy location but stops before choosing the label condition and exclusion action. | Found: Go to Data Loss Prevention > Policies and select + Create policy. ... Select the Custom template, then Custom policy. ... On the Locations page, set the Microsoft Copilot, Copilot Chat, and Copilot Cowork location to on. | Fix: Extend controls[2].ui.path and the rendered path to 'Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork > Content contains > Sensitivity labels > Prevent Copilot and Cowork from processing content'. The cited page documents that condition and action. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
- [supported, minor] Governance guidance: After rollout / behaviour: DLP activity can be reviewed to identify files restricted from Copilot processing. | Found: Review the DLP activity explorer to identify which files are restricted before enforcing the policy. | Fix: Remove the After rollout bullet 'Review DLP activity for the Copilot location to see which items Copilot was stopped from processing.' This also resolves the missing monitoring row. If that instruction is retained, narrow 'items' to 'files' and cite https://learn.microsoft.com/purview/deploymentmodels/depmod-sc-agents-step2. | Source: https://learn.microsoft.com/purview/deploymentmodels/depmod-sc-agents-step2
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: The checklist's instruction to review DLP activity has a corresponding controls-table row. | Found: Review DLP activity for the Copilot location to see which items Copilot was stopped from processing. | The table contains only the standalone-switch gap, licence assignment, and labelled-content exclusion. | Fix: Remove the After rollout bullet 'Review DLP activity for the Copilot location to see which items Copilot was stopped from processing.' Do not add a control row as part of this correction.
-->
