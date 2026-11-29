---
title: "Microsoft 365 admin center: Copilot security dashboard with Purview oversharing insights and DLP for Copilot"
slug: "microsoft-purview-compliance-portal-purview-in-microsoft-admin-center"
roadmapId: 523212
topic: "governance"
products: ["Microsoft Purview"]
summary: "A Security view under Copilot in the Microsoft 365 admin center shows Purview data protection and oversharing insights for Copilot and offers DLP policies for Copilot. It protects nothing until an administrator creates a policy."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "January CY2026"
previewDate: "November CY2025"
risk: "medium"
cost: "medium"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "mixed"
  notes: "Per the Microsoft Purview service description, DLP for prompts is included for all users of Microsoft Copilot and Copilot Chat, while DLP to restrict Copilot from processing files and emails needs Microsoft 365 E5/A5, Office 365 E5/A5 or a Purview Suite plan. A licence for the dashboard itself is not yet published."
audiences: ["m365-admin","security","compliance"]
tags: ["purview","dlp","m365-copilot","copilot-chat","m365-admin-center","oversharing","sensitivity-labels","sensitive-information-types"]
sources:
  - title: "Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/security-microsoft-copilot"
    kind: "learn"
  - title: "Learn about using Microsoft Purview Data Loss Prevention to protect interactions with Microsoft 365 Copilot, Copilot Chat, and Cowork"
    url: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "New-DlpCompliancePolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy"
    kind: "docs"
  - title: "Microsoft 365 Roadmap item 523212"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=523212"
    kind: "roadmap"
videos: []
related: ["sensitivity-labels","sensitive-information-types","administrative-units","web-search","role-groups"]
controls:
  - governs: "Where administrators view Copilot data protection and oversharing insights in the admin centre"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Overview > Security"
      docs: "https://learn.microsoft.com/copilot/plan/security-microsoft-copilot"
    api: null
    note: "Global Reader to view the Security section; AI Administrator to make changes."
  - governs: "Whether a DLP policy restricts what Microsoft 365 Copilot, Copilot Chat and Cowork process"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork"
      docs: "https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about"
    api:
      kind: "powershell"
      call: "New-DLPCompliancePolicy -Name \"Copilot Policy\" -Locations $loc -EnforcementPlanes @(\"CopilotExperiences\")"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy"
    note: "Security & Compliance PowerShell. $loc holds the Copilot location 470f2276-e011-4e9d-a6ec-20768be3a4b0. Simulation mode is available; scoping by administrative unit is in preview."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-02-10T00:15:36"
changes:
  - date: "2026-11-29"
    note: "New briefing: the Copilot security dashboard in the Microsoft 365 admin center, its roles, and the Purview DLP for Copilot policy and licensing it points to."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 67 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 67
  confirmed: 62
  unconfirmed: 3
  contradicted: 2
  attempts: 1
  hash: "715e053c19ea0f28603199fbb7d23e74"
---

## What's changing

Microsoft has added a Copilot security dashboard to the Microsoft 365 admin center, so AI and IT administrators can see Microsoft Purview data protection signals for Copilot without opening the Purview portal. Microsoft Learn says the dashboard "provides insights and controls to help you" prevent data leaks with a data loss prevention (DLP) policy, manage data oversharing and strengthen data compliance. It is reached at **Copilot > Overview > Security**, and Learn lists it as generally available.

The roadmap item states that administrators can gain visibility of oversharing risks and drive remediation, see how much of their sensitive Copilot interactions are protected, and turn on Purview DLP for Microsoft 365 Copilot from the dashboard. Learn does not describe the individual reports or the steps the dashboard takes to create a policy, so that part rests on the roadmap's description. The DLP policy it points to is documented in full: a Purview DLP policy for the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location.

The roadmap record shows the item as Launched, with a preview date of November CY2025 and a general availability target of January CY2026, release phases General Availability and Preview, on the web, for Worldwide (Standard Multi-Tenant).

## Why it matters

This puts Copilot data protection in front of the people who run Copilot rather than only the compliance team. Holders of the AI Administrator role can make changes from the dashboard, and the same role is listed among those that can create or edit DLP policies for the Copilot location. Expect Copilot owners to start creating policies that block prompts or exclude labelled content, so agree with the Purview owners who decides, and how those policies are tested, before they do.

Microsoft has not stated what happens on arrival beyond the dashboard being generally available. No source says existing Copilot behaviour changes: a DLP policy acts only once it exists and is turned on, so leaving the dashboard alone keeps today's exposure, including Copilot summarising overshared or labelled content a user can open.

## Risk assessment

**Data exposure**
- The dashboard reports on exposure rather than reading anything new for Copilot. The exposure it describes is Copilot's: prompts run in the security context of the user, so overshared content stays reachable until permissions are fixed or a DLP policy excludes it.
- A DLP rule using **Content contains > Sensitivity labels** stops Copilot using the item's content, but Learn says identified items "could be available in the citations of the response". Files uploaded directly into prompts are not scanned.

**Security & identity**
- Global Reader can view the Security section and AI Administrator is required to make changes. Review who holds AI Administrator, since it can also create or edit Copilot DLP policies.

**Autonomy & actions**
- No change from the dashboard itself: Microsoft lists its remediation workflow as "Purview-based policies (for example, DLP)", which an administrator creates and turns on.

**Change & support**
- A prompt-blocking policy stops Copilot answering; during preview, Word, Excel and PowerPoint may not clearly tell users why. Use simulation mode first and point the policy tip link at your own help page.
- DLP policy updates can take up to four hours to reach Copilot experiences, so expect a lag when testing.

## Cost and licensing

Microsoft has not published a licence for the dashboard itself. The DLP it offers is licensed as the Microsoft Purview service description sets out:

- **DLP to safeguard prompts** (blocking prompts or web searches that contain sensitive information types): included in every plan column the table lists, with the note that it "is available to all users of Microsoft Copilot and Copilot Chat".
- **DLP to restrict Copilot from processing files and emails** (sensitivity label conditions): included in Microsoft 365 E5/A5, Microsoft Purview Suite, Microsoft 365 E5/A5/F5 Information Protection and Governance and Office 365 E5/A5; not included in Microsoft 365 Business, Microsoft 365 E3 or Office 365 E3/E1 plans.

No meter is documented for these DLP policies. Indirect cost is the work of building a sensitivity label taxonomy and sensitive information types the policies can match, and support time when prompts are blocked.

## Scope

- **Who sees it:** administrators with Global Reader (view) or AI Administrator (change), in the Microsoft 365 admin center.
- **Who can create Copilot DLP policies:** Microsoft Entra AI Admin, Purview Data Security AI Admin and the Data Security AI Admins group, Compliance Administrator, Compliance Data Administrator, Information Protection, Information Protection Admin, Security Administrator and Global Admin, per the DLP for Copilot page.
- **What DLP covers:** Microsoft 365 Copilot, Copilot Chat and Cowork, and Copilot in Word, Excel and PowerPoint for label-based rules. Blocking sensitive information types in prompts is in preview and rolling out.
- **Clouds and platforms:** Worldwide (Standard Multi-Tenant) and web, as the roadmap record lists them.
- **Out of scope:** the dashboard covers Microsoft Copilot only; Copilot Studio agents, Foundry apps and third-party AI are covered by the separate Microsoft Security Dashboard for AI, which is in public preview.

## Governance guidance

### Before rollout
- Check who holds AI Administrator and Global Reader in Microsoft Entra ID, since they can change or view the Copilot security dashboard.
- Agree between the Copilot owner and the Purview DLP owner who creates policies for the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location.
- Confirm which users hold E5-tier or Purview Suite licences before relying on sensitivity label rules for Copilot.
- Publish an internal page explaining Copilot blocks, for use as the policy tip compliance URL.

### At rollout
- Open **Copilot > Overview > Security** in the Microsoft 365 admin center and record the current oversharing and protection figures as a baseline.
- Create Copilot DLP policies in simulation mode first, with separate rules for sensitive information types and sensitivity labels.
- Scope early policies to a pilot group or administrative unit, then widen them.

### After rollout
- Review DLP alerts and Activity explorer for Copilot matches, and compare the dashboard figures with the baseline.
- Allow up to four hours after any policy change before testing Copilot behaviour.
- Watch the Learn page and Message center for documentation of the dashboard's own reports and remediation steps.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Where administrators view Copilot data protection and oversharing insights in the admin centre</strong><br><small>Tenant</small><br><small class="controls__note">Global Reader to view the Security section; AI Administrator to make changes.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Overview › Security <a href="https://learn.microsoft.com/copilot/plan/security-microsoft-copilot" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether a DLP policy restricts what Microsoft 365 Copilot, Copilot Chat and Cowork process</strong><br><small>Tenant</small><br><small class="controls__note">Security &amp; Compliance PowerShell. $loc holds the Copilot location 470f2276-e011-4e9d-a6ec-20768be3a4b0. Simulation mode is available; scoping by administrative unit is in preview.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data Loss Prevention › Policies › + Create policy › Custom › Custom policy › Locations › Microsoft Copilot, Copilot Chat, and Copilot Cowork <a href="https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-DLPCompliancePolicy -Name &quot;Copilot Policy&quot; -Locations $loc -EnforcementPlanes @(&quot;CopilotExperiences&quot;)</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The dashboard is an entry point, not a separate policy engine: what it enforces is a Purview DLP policy for the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location, which is only available in the **Custom** template and disables all other locations for that policy. The rule that does the blocking is created with `New-DLPComplianceRule` (the reference example uses `-RestrictAccess @(@{setting="ExcludeContentProcessing";value="Block"})`). A single rule cannot combine sensitive information type and sensitivity label conditions; use one rule per condition. Policy scoping follows the user who submits the prompt, not the owner of the content. Microsoft Learn documents no API for the dashboard view itself at the time of writing (November 2026).

## Open questions

- Does the dashboard's "turn on DLP" action create the same Custom policy for the Copilot location as the Purview portal, and does it start in simulation mode? Watch the Security for Microsoft Copilot page.
- Which oversharing remediation actions can be taken from the admin center, and do any of them need SharePoint Advanced Management or Purview Data Security Posture Management licences?
- Will the dashboard itself carry a licence requirement, or show reduced figures in tenants without E5-tier plans?
- Are changes made from the dashboard recorded in the unified audit log under the administrator's identity?

<!-- rationale
risk: Medium. The dashboard is a new control surface; left alone, Copilot keeps processing labelled files and sensitive prompts as it does today; holders of the AI Administrator role can make changes from it.
cost: Medium. DLP that stops Copilot processing labelled files and emails is included only in E5-tier and Purview Suite plans; DLP for prompts is included for all Copilot and Copilot Chat users. A licence for the dashboard itself is not yet published.
impact: Low. Only administrators see the dashboard. Users notice only once a DLP policy for Copilot is turned on and starts blocking prompts or excluding content.
-->

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] summary; Why it matters; Risk assessment: Autonomy & actions; rationale: risk and impact / default: The dashboard protects nothing until an administrator creates and turns on a policy, so leaving it alone preserves today's Copilot behaviour and exposure. | Found: Searched: Copilot security dashboard automatically create DLP policy existing policies protections; "Copilot security dashboard" "default" "enable". Read Security for Microsoft Copilot and DLP for Copilot: neither specifies the dashboard's arrival behaviour. | Fix: Replace the summary's second sentence with 'Its remediation workflow uses Purview-based policies such as DLP.' Remove assertions in Why it matters, Autonomy & actions and the rationales that leaving the dashboard alone guarantees unchanged processing or no protection. Retain 'Microsoft has not stated what happens on arrival' and base the risk rationale on today's behaviour continuing as an assessment assumption, not a documented default.
- [contradicted, blocker] controls[1].api / command: New-DLPCompliancePolicy -Name "Copilot Policy" -Locations $loc -EnforcementPlanes @("CopilotExperiences") is the operation that restricts what Copilot processes. | Found: The fourth command creates the DLP policy using the $loc variable for the value of the Locations parameter ... The last command creates the DLP rule with the name "Copilot Rule" | Fix: Replace controls[1].api.call with 'New-DLPComplianceRule -Policy <policy> -RestrictAccess @(@{setting="ExcludeContentProcessing";value="Block"})' and its docs with https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancerule. Replace the $loc note with 'Security & Compliance PowerShell. Creates the blocking rule in an existing Copilot-location policy; rule conditions and required naming parameters are supplied as documented in the reference.' The Copilot example at https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy demonstrates this rule action; retain that page in sources. | Source: https://learn.microsoft.com/powershell/module/exchangepowershell/new-dlpcompliancepolicy
- [unsupported, major] Risk assessment: Data exposure / behaviour: The dashboard does not read anything new for Copilot. | Found: Searched: "Copilot security dashboard" "data" "reads". Read Security for Microsoft Copilot and returned DSPM/data-security excerpts: aggregation of Purview signals is documented, but no statement establishes that nothing new is read. | Fix: Replace 'The dashboard reports on exposure rather than reading anything new for Copilot' with 'The dashboard aggregates Microsoft Purview signals for Copilot', as stated in the comparison table at https://learn.microsoft.com/copilot/plan/security-microsoft-copilot.
- [unsupported, major] Governance controls / behaviour: The dashboard is not a separate policy engine and enforces the same Custom Copilot-location policy described for the Purview portal. | Found: Searched: Copilot security dashboard automatically create DLP policy existing policies protections. Read Security for Microsoft Copilot and DLP for Copilot: Purview-based remediation is stated, not a dashboard engine or exact policy-creation mechanics. | Fix: Replace the first sentence of Governance controls with 'The dashboard's remediation workflow uses Purview-based policies such as DLP. In the Purview portal, the Microsoft Copilot, Copilot Chat, and Copilot Cowork location is only available in the Custom policy template and selecting it disables all other locations for that policy.' The two cited Learn pages state those facts without asserting an undocumented engine or equivalence.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui / admin-path: The Purview route is Data Loss Prevention > Policies > + Create policy > Custom > Custom policy > Locations > Microsoft Copilot, Copilot Chat, and Copilot Cowork. | Found: Go to Data Loss Prevention > Policies and select + Create policy. Select the Custom template, then Custom policy. On the Locations page, set the Microsoft Copilot, Copilot Chat, and Copilot Cowork location to on. | Fix: The printed route reaches the correct location selection but not the blocking action. Keep the route and add to controls[1].note: 'This path selects the policy location. To exclude labelled content, add a rule with Content contains > Sensitivity labels and the action Prevent Copilot and Cowork from processing content.' The condition and action are stated in Supported conditions and actions at https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
- [contradicted, minor] Governance guidance; Governance controls / consistency: The checklist names role-assignment review, policy-tip URL configuration and DLP alerts/Activity explorer review without corresponding controls-table coverage. | Found: Checklist: 'Check who holds AI Administrator and Global Reader'; 'policy tip compliance URL'; 'Review DLP alerts and Activity explorer'. Table: only the dashboard entry point and Copilot DLP policy location. | Fix: Remove the checklist bullets that direct role-assignment review, preparation of a policy-tip compliance URL and DLP alerts/Activity explorer review; alternatively narrow the latter to 'Compare the dashboard figures with the baseline.' These checklist controls have no table rows. Do not add new rows as part of this correction.
-->
