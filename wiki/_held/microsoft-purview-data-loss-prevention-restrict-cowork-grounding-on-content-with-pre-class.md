---
title: "Microsoft Purview DLP: keep Cowork from grounding on content that matches sensitive information types"
slug: "microsoft-purview-data-loss-prevention-restrict-cowork-grounding-on-content-with-pre-class"
roadmapId: 582559
topic: "governance"
products: ["Microsoft Purview"]
summary: "A planned DLP condition lets admins stop Copilot Cowork using files and emails already classified with chosen sensitive information types, even unlabelled ones. Nothing changes until an admin adds it to a policy; target January CY2027."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "January CY2027"
previewDate: "January CY2027"
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "The Microsoft Purview service description lists DLP to restrict Copilot from processing files and emails as included in Microsoft 365 E5/A5, Microsoft Purview Suite, Microsoft 365 E5/A5/F5 Information Protection and Governance and Office 365 E5/A5, and not included in E3 or Business plans. Nothing specific to this condition is published."
audiences: ["compliance","security","m365-admin"]
tags: ["purview","dlp","cowork","sensitive-information-types","sensitivity-labels","m365-copilot"]
sources:
  - title: "Microsoft 365 Roadmap 582559"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582559"
    kind: "roadmap"
  - title: "Learn about using Microsoft Purview Data Loss Prevention to protect interactions with Microsoft 365 Copilot, Copilot Chat, and Cowork"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Use Microsoft Purview to manage data security & compliance for Microsoft 365 Copilot Cowork"
    url: "https://learn.microsoft.com/purview/ai-copilot-cowork"
    kind: "learn"
  - title: "New-DlpComplianceRule"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancerule"
    kind: "docs"
  - title: "Whether a DLP policy applies to Copilot and Cowork interactions, and for which users (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy"
    kind: "learn"
videos: []
related: ["microsoft-purview-data-loss-prevention-for-microsoft-cowork","microsoft-purview-data-loss-prevention-to-prevent-m365-copilot-processing-content-with-sen","sensitive-information-types","sensitivity-labels","microsoft-purview-data-loss-prevention-admin-units-support-for-copilot-and-cowork-dlp"]
controls:
  - governs: "Whether a DLP policy applies to Copilot and Cowork interactions, and for which users"
    scope: "user"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork"
      docs: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    api:
      kind: "powershell"
      call: "New-DLPCompliancePolicy -Name \"Copilot Policy\" -Locations $loc -EnforcementPlanes @(\"CopilotExperiences\")"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy"
    note: "$loc holds the Microsoft 365 Copilot location (470f2276-e011-4e9d-a6ec-20768be3a4b0) with inclusions and exclusions. Security & Compliance PowerShell."
  - governs: "Excluding unlabelled files and emails that match chosen SITs from Cowork grounding"
    scope: "user"
    ui: null
    api: null
    note: "Planned by the roadmap item for January CY2027. Learn documents the SIT condition for this location only for prompt text at the time of writing."
  - governs: "Excluding files and emails with chosen sensitivity labels from Copilot and Cowork processing"
    scope: "user"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork > Content contains > Sensitivity labels"
      docs: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    api:
      kind: "powershell"
      call: "New-DLPComplianceRule -Name \"Copilot Rule\" -Policy \"Copilot Policy\" -AdvancedRule $advrule -RestrictAccess @(@{setting=\"ExcludeContentProcessing\";value=\"Block\"})"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy"
    note: "Today's alternative; covers labelled items only. The action is Prevent Copilot and Cowork from processing content. $advRule names the label GUID."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-12-04T00:17:04"
changes:
  - date: "2026-12-04"
    note: "New briefing: planned DLP condition to exclude SIT-matched files and emails from Cowork grounding, with today's label-based alternative and licensing."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 65 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-04"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 65
  confirmed: 62
  unconfirmed: 2
  contradicted: 1
  attempts: 1
  hash: "1dd4fb6d0fb0e559ba498701392ccdfe"
---

## What's changing

Microsoft plans to let a Microsoft Purview Data Loss Prevention (DLP) policy keep Copilot Cowork from grounding its responses on files and emails that contain chosen sensitive information types (SITs, the patterns Purview uses to recognise data such as card or passport numbers). Microsoft Learn does not describe this capability yet, so what follows about its behaviour is the roadmap's description.

The roadmap item states that admins add the **Content contains sensitive information types** condition to a Copilot & Cowork DLP policy and choose the **Restrict Copilot from processing content** action. Content already classified with matching SITs is then excluded from Cowork grounding, even when it carries no sensitivity label. The item says the user's access to the content and its discoverability in search do not change, and that the condition can be combined with existing sensitivity label conditions.

Today's Learn page for the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** policy location documents the SIT condition only for text typed into a prompt, and documents file and email exclusion only by sensitivity label. It also states that sensitive info types and sensitivity labels conditions cannot be used in the same rule, though each can have its own rule in the same policy. How the roadmap's "combined" will work against that rule is not yet documented.

The item is **In development**, with preview and general availability both targeted for January CY2027, for the Worldwide (Standard Multi-Tenant) cloud on the Web platform.

## Why it matters

Microsoft Learn documents file and email exclusion for this location by sensitivity label, so unlabelled content that contains regulated data stayed available for grounding to any user who could open it. This condition is aimed at that gap: tenants with patchy labelling can protect content by what it contains rather than by whether someone labelled it.

It is a new option, not a change to existing policies. Nothing is excluded until an administrator adds the condition to a policy, so Cowork goes on grounding on whatever each user can access. The practical risk is in configuration: a broad SIT selection could quietly remove large amounts of useful content from Cowork answers,.

## Risk assessment

**Data exposure**
- Copilot and Cowork prompts run in the security context of the user, so this condition narrows what Cowork uses, not what users can open; the roadmap states access and search discoverability are unchanged.
- For sensitivity-label rules Learn says excluded items can still appear in citations; whether SIT-matched items behave the same way is not yet documented.
- Learn states DLP cannot scan files uploaded directly into a prompt, so expect files a user uploads to Cowork to fall outside this condition unless Microsoft documents otherwise.

**Security & identity**
- Policy scope follows the user who submits the prompt, not the content owner, so a policy scoped to one group protects content only in that group's Cowork sessions.

**Autonomy & actions**
- No change: the condition restricts what Cowork reads and adds no new action.

**Change & support**
- DLP policy updates can take up to four hours to reach Copilot and Cowork, so expect a lag between saving a rule and seeing its effect.
- Over-broad SIT choices will reduce answer quality without an obvious cause; expect help desk queries.

## Cost and licensing

The Microsoft Purview service description lists **Purview Data Loss Prevention (DLP) to restrict Copilot from processing files and emails** as included in Microsoft 365 E5/A5, Microsoft Purview Suite/EDU/FLW, Microsoft Defender + Purview Suite FLW, Microsoft 365 E5/A5/F5 Information Protection and Governance, and Office 365 E5/A5. It is listed as not included in Microsoft 365 Business Basic/Standard/Premium, Microsoft 365 E3/A3/A1/G3/F3/F1 or Office 365 E3/E1/A3/A1/G3/G1/F3.

No meter is documented for this capability at the time of writing (December 2026). Indirect costs are admin time to choose SITs, run the policy in simulation and handle user queries. Licensing specific to the SIT condition for content is not yet published.

## Scope

- **Users:** those in the scope of a DLP policy that uses the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location; scoping is by the user who submits the prompt.
- **Content:** files and emails already classified with matching SITs, per the roadmap. Which classification results count, and whether the email date limit for label rules (emails sent on or after January 1, 2025) applies, is not yet documented.
- **Roles:** Learn lists Microsoft Entra AI Admin, Purview Data Security AI Admin, the Purview Data Security AI Admins role group, Purview Compliance Administrator, Purview Compliance Data Administrator, Purview Information Protection, Purview Information Protection Admin, Purview Security Administrator and Microsoft Entra Global Admin as able to create or edit policies for this location.
- **Clouds and platforms:** Worldwide (Standard Multi-Tenant); Web, as the roadmap record lists them.
- **Policy template:** the location is available only in the **Custom** policy template, and selecting it disables all other locations for that policy.

## Governance guidance

### Before rollout
- Decide which SITs mark content that Cowork must not ground on, starting from the SITs your existing Exchange, SharePoint and OneDrive DLP policies already detect.
- Check that the tenant's licences include DLP to restrict Copilot from processing files and emails (E5-level plans) for the users in scope.
- Review existing Copilot and Cowork DLP policies and their label rules, planning separate rules for SIT and label conditions until Microsoft documents how they combine.

### At rollout
- Add the SIT condition in a new rule on a Copilot and Cowork DLP policy, scoped first to a pilot group, and run it in simulation mode.
- Allow up to four hours after each policy change before testing Cowork responses.
- Tell pilot users that some files may be cited or omitted without their content being used.

### After rollout
- Compare Cowork answers for pilot users before and after enforcement to confirm the SITs chosen are not removing routine content.
- Widen the policy scope once the pilot shows the expected exclusions.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a DLP policy applies to Copilot and Cowork interactions, and for which users</strong><br><small>User</small><br><small class="controls__note">$loc holds the Microsoft 365 Copilot location (470f2276-e011-4e9d-a6ec-20768be3a4b0) with inclusions and exclusions. Security &amp; Compliance PowerShell.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › + Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DLPCompliancePolicy -Name &quot;Copilot Policy&quot; -Locations $loc -EnforcementPlanes @(&quot;CopilotExperiences&quot;)</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Excluding unlabelled files and emails that match chosen SITs from Cowork grounding</strong><br><small>User</small><br><small class="controls__note">Planned by the roadmap item for January CY2027. Learn documents the SIT condition for this location only for prompt text at the time of writing.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Excluding files and emails with chosen sensitivity labels from Copilot and Cowork processing</strong><br><small>User</small><br><small class="controls__note">Today's alternative; covers labelled items only. The action is Prevent Copilot and Cowork from processing content. $advRule names the label GUID.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › + Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork › Content contains › Sensitivity labels <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DLPComplianceRule -Name &quot;Copilot Rule&quot; -Policy &quot;Copilot Policy&quot; -AdvancedRule $advrule -RestrictAccess @(@{setting=&quot;ExcludeContentProcessing&quot;;value=&quot;Block&quot;})</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The roles listed under Scope can create or edit policies for this location; Purview Data Security AI Admin does not have access to read prompts and responses. Learn states policy simulation mode is available for Microsoft 365 Copilot and Cowork, which is how to trial a rule before enforcing it. The PowerShell route is in Security & Compliance PowerShell; the documented example builds the policy with `New-DLPCompliancePolicy` and the label rule with `New-DLPComplianceRule`, and Microsoft Learn documents no parameter value for a SIT-based content restriction for this location at the time of writing (December 2026). The sensitivity-label rule in the table is the exclusion Learn documents for files and emails today, and it acts on labelled items.

## Open questions

- How will the SIT condition for content be combined with sensitivity label conditions, given Learn currently says the two cannot share a rule? Watch the DLP for Copilot Learn page.
- Will SIT-matched items still appear in Cowork citations, as labelled items do?
- Which classification counts as "pre-classified", and how soon after content is created or edited does a match take effect?
- Does the condition apply to Microsoft 365 Copilot and Copilot Chat as well as Cowork, and to emails sent before January 1, 2025?
- Will Security & Compliance PowerShell gain a documented value for this restriction? Watch the New-DlpComplianceRule reference.

<!-- rationale
risk: Low. This is a new restriction that applies only once an administrator adds it to a Copilot and Cowork DLP policy; left alone, Cowork keeps grounding on what users can already access, as it does today.
cost: Low. DLP that restricts Copilot from processing files and emails is included in Microsoft 365 E5/A5, Office 365 E5/A5 and the Purview Suite plans; E3 and Business plans do not include it. Otherwise the cost is admin time.
impact: Low. Compliance and security admins configure it; users notice only where a policy excludes content from their Cowork responses.
-->

<!-- verifier-findings (2026-12-04, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] front matter: defaultState; summary; Why it matters; rationale: risk / default: The new condition is admin-opt-in, changes no existing policies, and excludes nothing until an administrator adds it. | Found: Searched: '"Cowork" "DLP" "pre-classified" "default"' and '"Cowork" "DLP" "default" content condition policy'; read roadmap, Copilot DLP location and default-policy search excerpts. None states this condition's arrival default or existing-policy treatment. | Fix: Set defaultState to "unknown". Replace the summary's 'Nothing changes until an admin adds it to a policy' with 'Microsoft has not stated its arrival default'. Replace Why it matters' assertions that existing policies do not change and nothing is excluded until configuration with 'Microsoft has not stated what happens on arrival; no source says existing behaviour changes.' In the risk rationale replace the opt-in assertion with 'Low. With the arrival default unstated, this assessment assumes today's behaviour continues; Microsoft has not described a change to existing policies.'
- [unsupported, major] Why it matters; rationale: risk / behaviour: Unlabelled regulated content stayed available for grounding to any user who could open it, and Cowork grounds on whatever each user can access. | Found: Searched: '"Cowork" "unlabeled" "grounding"'; read Copilot DLP location, Cowork Purview support and Responsible AI FAQ. They establish permission requirements and particular exclusions, not universal or historical availability of every accessible item. | Fix: Replace the first Why it matters sentence with 'Microsoft Learn documents file and email exclusion for this location by sensitivity label; the roadmap plans to extend exclusion to pre-classified SIT matches, including unlabelled content.' Replace 'Cowork goes on grounding on whatever each user can access' and 'Cowork keeps grounding on what users can already access, as it does today' with 'Cowork remains subject to existing permissions and applicable DLP policies.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: SIT definition / behaviour: SITs are pattern-based classifiers used to recognize sensitive information such as card and passport numbers. | Found: Sensitive information types (SITs) are pattern-based classifiers. They detect sensitive information like social security, credit card, or bank account numbers | Fix: Add https://learn.microsoft.com/purview/sit-sensitive-information-type-learn-about to sources for the pattern-based-classifier definition; the cited Copilot DLP page supplies the card and passport examples. | Source: https://learn.microsoft.com/purview/sit-sensitive-information-type-learn-about
- [contradicted, minor] Governance guidance: At rollout; Governance controls table / consistency: The checklist's instruction to run the policy in simulation mode has no corresponding controls-table row. | Found: At rollout: 'run it in simulation mode'. The controls table covers location/user scoping, the unpublished SIT content restriction, and label-based exclusion; it does not cover policy simulation mode. | Fix: Remove 'and run it in simulation mode' from the At rollout checklist: this instruction names a control that is not represented in the controls table.
-->
