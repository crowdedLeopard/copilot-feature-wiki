---
title: "Microsoft 365 Copilot: list the attachments on email a user sent or received"
slug: "m365-copilot-list-email-attachments-in-m365-copilot"
roadmapId: 497909
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft 365 Copilot users can ask Copilot to list the file attachments on email they sent or received. It is launched with no admin setting of its own; check how your Copilot DLP policies treat labelled email and brief users."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","Developer","iOS","Linux","Mac","Teams and Surface Devices","Web"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft Copilot requires a Microsoft Copilot licence and a qualifying prerequisite licence. No licence requirement specific to attachment listing is published. Separately, Microsoft's requirements page says Copilot Chat is available to users with an eligible Microsoft 365 subscription."
audiences: ["m365-admin","compliance","change-adoption"]
tags: ["m365-copilot","copilot-chat","outlook","dlp","sensitivity-labels","oversharing"]
sources:
  - title: "Microsoft 365 Roadmap 497909"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=497909"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Learn about using Microsoft Purview Data Loss Prevention to protect interactions with Microsoft 365 Copilot, Copilot Chat, and Cowork"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "Whether Copilot processes email carrying chosen sensitivity labels (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    kind: "learn"
videos: []
related: ["m365-copilot-catchup-on-important-emails-in-copilot-chat","sensitivity-labels","oversharing"]
controls:
  - governs: "Tenant-wide switch for listing email attachments in Copilot"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting or API for this capability alone at the time of writing (December 2026)."
  - governs: "Whether Copilot processes email carrying chosen sensitivity labels"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork > Content contains > Sensitivity labels > Prevent Copilot and Cowork from processing content"
      docs: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    api:
      kind: "powershell"
      call: "New-DLPComplianceRule -Name \"Copilot Rule\" -Policy \"Copilot Policy\" -AdvancedRule $advrule -RestrictAccess @(@{setting=\"ExcludeContentProcessing\";value=\"Block\"})"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps"
    note: "Rule condition Content contains > Sensitivity labels. Covers email sent on or after January 1, 2025; excluded items can still appear in citations. Security & Compliance PowerShell."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-05-19T22:45:25"
changes:
  - date: "2026-12-04"
    note: "New briefing: launched attachment listing in Microsoft 365 Copilot, with Copilot DLP label controls and the licensing gap."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 49 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-04"
    note: "Corrected the default state to user-opt-in (users ask Copilot for the list), set licensing to the Microsoft Copilot licence requirement, and extended the Purview path to the label condition and action."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 61 statements confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 63 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-11"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 63
  confirmed: 61
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "e9890f437c1dbb895516fb9f1fec5c25"
---

## What's changing

Microsoft 365 Copilot can now list the file attachments on email a user sent or received. The roadmap item states that users will be able to list those attachments in Microsoft 365 Copilot. The Microsoft 365 Copilot release notes describe the shipped behaviour: Copilot "now provides a list of email file attachments from messages you sent or received", and a user can ask it to list email attachments from a specific sender or date, then review the generated list.

Microsoft Learn has no page for this capability beyond that release note, so how the list is built and which mailboxes it draws on are not described. The release note names no admin setting and no action for administrators. Microsoft's release notes say Copilot features are introduced using a safe deployment model, gradually rolling out to a subset of users within a tenant before expanding across the organisation.

The roadmap record marks the item Launched, General Availability, with a target of May CY2026, for the Worldwide (Standard Multi-Tenant) cloud. The release notes list it in the July 29, 2026 update (updates released between July 15, 2026, and July 29, 2026) under Microsoft 365 Copilot Chat, for Android, Windows, iOS, Mac and Web. The roadmap record also lists Linux, Developer, and Teams and Surface Devices.

## Why it matters

The capability does not widen what a user can reach, but it makes gathering that material easier. A user who asks for every attachment from one supplier, or from one month, gets a single list instead of searching mail by hand. That is useful, and it also makes it easier to collect files that arrived from outside the organisation or were sent in error.

Users can ask Microsoft 365 Copilot chat to list email attachments from a specific sender or date, then review the generated list. Microsoft Learn documents no switch for this capability alone, so the decision that remains is which labelled email Copilot may process, through Microsoft Purview DLP. Expect questions about why a file is or is not in the list where such a policy applies.

## Risk assessment

**Data exposure**
- The list is drawn from messages the user sent or received. Microsoft states that all Microsoft 365 Copilot prompts run in the security context of the user who initiates the prompt, so the list reflects mail the user can already open. The requirements page adds that Copilot can also use content a user is permitted to access in archive, shared and delegate mailboxes; whether attachment listing reaches those mailboxes is not stated.
- A DLP policy on the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location can stop Copilot processing email with chosen sensitivity labels, but Microsoft says identified items still appear in the citations of the response. Treat such a policy as stopping Copilot using an email's content, not as hiding that the email or its attachments exist, until Microsoft says how the list treats them.

**Security & identity**
- Attachments from outside senders are untrusted content. Microsoft documents a preview DLP condition, **Email is received from** > **External users**, that excludes external email from grounding, summarisation and citation in Microsoft 365 Copilot and Copilot Chat. How it affects this list is not stated.

**Autonomy & actions**
- No change: the release note describes a list the user asks for and reviews, and describes no action Copilot takes on the files.

**Change & support**
- Label-based exclusion covers emails sent on or after January 1, 2025, and DLP policy updates can take up to four hours to reach Copilot, so the same request can return different results for different users or on different days.

## Cost and licensing

**Licence.** The [Microsoft Copilot requirements](https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements) page says Microsoft Copilot (formerly Microsoft 365 Copilot) requires a Microsoft Copilot licence and a qualifying prerequisite licence. No licence requirement specific to attachment listing is published. The same page says Microsoft Copilot Chat is available to users with an eligible Microsoft 365 subscription; the release note files the feature under Microsoft 365 Copilot Chat but does not say that Chat users without a Microsoft Copilot licence get it. The same page says an Exchange Online mailbox is required for experiences that use email, calendar, meeting, or other mailbox data.

**Meter.** No meter or charge specific to this capability is published.

**Indirect costs.** Compliance and admin time to check which sensitivity labels the Copilot DLP location excludes, and to explain to users what the list draws on. For DLP licensing, Microsoft's [DLP for Copilot](https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about) page refers readers to the Microsoft 365 Enterprise plans and the Microsoft 365 service descriptions.

## Scope

- **Users:** people using Microsoft 365 Copilot chat. Microsoft Copilot requires a Microsoft Copilot licence and a qualifying prerequisite licence; no licence requirement specific to attachment listing is published (see Cost and licensing). An Exchange Online mailbox is required for mailbox experiences, and the requirements page says Microsoft Copilot isn't available in group mailboxes.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platforms:** the roadmap record lists Android, Desktop, Developer, iOS, Linux, Mac, Teams and Surface Devices, and Web; the release note lists Android, Windows, iOS, Mac and Web.
- **Roles:** creating or editing a DLP policy for the Copilot location needs one of the roles Microsoft lists, including Microsoft Entra AI Admin, Purview Data Security AI Admin, Purview Compliance Administrator and Purview Security Administrator.
- **Rollout:** Launched on the roadmap; listed in the July 29, 2026 release notes.

## Governance guidance

### Before rollout
- Check in the Microsoft Purview portal whether a DLP policy on the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location excludes the sensitivity labels your most sensitive mail carries.
- Test with a pilot mailbox whether attachments on a label-excluded email still appear in the list, since Microsoft says excluded items can still appear in citations.

### At rollout
- Tell Copilot users that the list is built from mail they sent or received, and that policy may stop Copilot using the content of labelled mail.
- Brief the help desk that DLP changes can take up to four hours to reach Copilot and that label exclusion covers email sent on or after January 1, 2025.

### After rollout
- Review DLP alerts from the Copilot location policy for patterns in excluded email.
- Watch the Microsoft 365 Copilot release notes and Message center for an admin setting or licensing statement for this capability.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch for listing email attachments in Copilot</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting or API for this capability alone at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot processes email carrying chosen sensitivity labels</strong><br><small>Tenant</small><br><small class="controls__note">Rule condition Content contains &gt; Sensitivity labels. Covers email sent on or after January 1, 2025; excluded items can still appear in citations. Security &amp; Compliance PowerShell.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › + Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork › Content contains › Sensitivity labels › Prevent Copilot and Cowork from processing content <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DLPComplianceRule -Name &quot;Copilot Rule&quot; -Policy &quot;Copilot Policy&quot; -AdvancedRule $advrule -RestrictAccess @(@{setting=&quot;ExcludeContentProcessing&quot;;value=&quot;Block&quot;})</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that switches attachment listing off on its own at the time of writing (December 2026). The DLP row acts on individual emails by sensitivity label, not on the capability, and Microsoft says excluded items can still appear in citations. The Copilot policy location is available only in the **Custom** policy template, and selecting it disables all other locations for that policy. DLP scoping for Copilot is based on the user who submits the prompt, not the owner of the email. Policy updates can take up to four hours to reach Copilot.

## Open questions

- Do Copilot Chat users without a Microsoft Copilot licence get attachment listing? Microsoft Copilot requires a Microsoft Copilot licence and a qualifying prerequisite licence, and no licence requirement specific to attachment listing is published. Watch the release notes and the Microsoft Copilot requirements page.
- Does the list include attachments on email that a DLP policy excludes by sensitivity label, given that excluded items can still appear in citations?
- Does the list draw on shared, delegate and archive mailboxes the user can access, or only the primary mailbox?
- Does the preview DLP condition for external email remove external attachments from the list?
- Will Microsoft add a tenant setting or a Message center notice for this capability?

<!-- rationale
risk: Low. Copilot lists attachments from mail the user sent or received, and Microsoft states that Copilot prompts run in the security context of the user who initiates the prompt, so nothing new becomes reachable.
cost: Low. Microsoft Copilot requires a Microsoft Copilot licence and a qualifying prerequisite licence. No licence requirement specific to attachment listing is published, and no meter for it; the known cost is admin time to check Copilot DLP coverage and brief users and the help desk.
impact: Medium. Copilot users who ask for attachments by sender or date get a new kind of answer; administrators get no new setting to manage.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] licensing.notes; Cost and licensing; Scope; Open questions; rationale: cost / licensing: Microsoft Copilot requires a qualifying prerequisite licence in addition to the Copilot licence. | Found: Users need a Microsoft Copilot license. You can purchase Microsoft Copilot without a qualifying Microsoft 365 subscription. Users need licenses for the Microsoft 365 apps and services where they plan to use Copilot. | Fix: Remove 'and a qualifying prerequisite licence' wherever it occurs in licensing.notes, Cost and licensing, Scope, Open questions and the cost rationale. Use: 'Microsoft Copilot requires a Microsoft Copilot licence. Users need licences for the Microsoft 365 apps and services where they plan to use Copilot.' Retain the separately stated Exchange Online mailbox requirement. Source: https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements. | Source: https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements
- [contradicted, blocker] Cost and licensing: Indirect costs; controls[1]; Governance guidance / licensing: The briefing describes configuring label-based Copilot DLP and refers readers elsewhere for licensing without stating a licence prerequisite. | Found: Your tenant must have an E5 license to configure the following DLP controls for the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** policy location: - **Content contains** > **Sensitivity labels**, to prevent files and emails with selected sensitivity labels from being processed. | Fix: Replace the final DLP licensing sentence in Cost and licensing with: 'To configure Content contains > Sensitivity labels at the Microsoft Copilot, Copilot Chat, and Copilot Cowork policy location, the tenant must have an E5 licence.' Keep its existing DLP source link: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] licensing.notes; Cost and licensing: Licence / licensing: Copilot Chat is available to users with an eligible Microsoft 365 subscription. | Found: Eligible Microsoft 365 subscriptions provide access to Copilot Chat but available features and access to organizational information vary by license, organizational settings, and feature rollout. | Fix: Update this sentence and its attribution to the current cited requirements page: 'Microsoft's requirements page says a Microsoft Copilot licence is not required for Copilot Chat.' The current fetched requirements page uses that wording rather than the older eligible-subscription wording returned in some search excerpts. Source: https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements. | Source: https://learn.microsoft.com/training/modules/work-smarter-with-microsoft-365-copilot-chat/
-->
