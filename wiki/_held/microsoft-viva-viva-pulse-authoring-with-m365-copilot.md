---
title: "Viva Pulse: Copilot helps authors add, rewrite and draft survey questions"
slug: "microsoft-viva-viva-pulse-authoring-with-m365-copilot"
roadmapId: 484851
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Microsoft plans Copilot help for Viva Pulse authors to add or rewrite a question and build a survey from scratch. Copilot in Viva Pulse is on by default for licensed users; tell authors and check your feature access policies."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Teams and Surface Devices","Web"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft Learn says Copilot capabilities in Viva Pulse are enabled by default for users with a premium Viva Pulse licence (Viva Suite, Viva Glint, or Viva Workplace Analytics and Employee Feedback) or a Microsoft Copilot licence. Nothing specific to authoring is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["viva-pulse","m365-copilot","viva-feature-access-management","survey-questions","copilot-control-system","licensing"]
sources:
  - title: "Microsoft 365 Roadmap 484851"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=484851"
    kind: "roadmap"
  - title: "Set up Microsoft Copilot in Viva Pulse"
    url: "https://learn.microsoft.com/viva/pulse/copilot-in-pulse/configure-copilot-in-pulse"
    kind: "learn"
  - title: "Granular access controls for Viva Pulse"
    url: "https://learn.microsoft.com/viva/pulse/setup-admin-access/granular-access-controls"
    kind: "learn"
  - title: "Viva Pulse licensing requirements"
    url: "https://learn.microsoft.com/viva/pulse/get-started/licensing-requirements"
    kind: "learn"
  - title: "Control access to features in Microsoft 365"
    url: "https://learn.microsoft.com/viva/feature-access-management"
    kind: "learn"
  - title: "Control who can access features in Microsoft Viva using the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/viva/control-access-admin-center"
    kind: "learn"
  - title: "Control access to features in Microsoft 365 using PowerShell"
    url: "https://learn.microsoft.com/viva/manage-access-policies"
    kind: "learn"
  - title: "Which users hold a Viva Pulse licence and can send Pulse requests (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["viva-feature-access-management","microsoft-viva-viva-pulse-new-pulse-customization-options","microsoft-viva-viva-pulse-capture-targeted-copilot-sentiment-from-power-and-novice-users","licensing"]
controls:
  - governs: "Whether Copilot in Viva Pulse is on, for the tenant, groups or users"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Manage feature access > Create a policy > app > feature > Access setting"
      docs: "https://learn.microsoft.com/viva/control-access-admin-center"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaPulse -FeatureId CopilotInVivaPulse -Name <policy name> -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/viva/manage-access-policies"
    note: "Viva Pulse admin. Learn describes CopilotInVivaPulse as controlling Copilot report summaries; whether it covers authoring is not yet documented."
  - governs: "Whether authors can add their own questions or edit stock questions (Customization)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Manage feature access > Create a policy > app > feature > Access setting"
      docs: "https://learn.microsoft.com/viva/control-access-admin-center"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId VivaPulse -FeatureId CustomizationControl -Name <policy name> -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/viva/manage-access-policies"
    note: "Viva Pulse admin. Existing control over question editing; not documented as governing Copilot suggestions."
  - governs: "Which users hold a Viva Pulse licence and can send Pulse requests"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and apps > Licenses > Viva Pulse"
      docs: "https://learn.microsoft.com/viva/pulse/get-started/licensing-requirements"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Copilot in Viva Pulse is also enabled for users with a Microsoft Copilot licence, so this row does not cover them."
confidence: "medium"
created: "2026-12-09"
updated: "2026-12-09"
roadmapModified: "2026-02-18T00:00:38"
changes:
  - date: "2026-12-09"
    note: "New briefing: Copilot authoring in Viva Pulse, its default for licensed users and the Viva feature access policies that govern Copilot in Pulse."
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 49 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-09"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 49
  confirmed: 47
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "807c150ab97e23508aded1a41e2ee8d4"
---

## What's changing

Microsoft plans to let Viva Pulse authors use Copilot to add a question, rewrite a question and create a survey from scratch, so they can build and send a feedback survey to their team faster. The roadmap item states that Copilot will capture what the author needs and recommend survey questions that fit their scenario.

Microsoft Learn does not yet describe the authoring feature itself, so what follows about its behaviour is the roadmap's description. The Learn page for Copilot in Viva Pulse documents report summaries today and says: "In the future, we'll be bringing newer Copilot capabilities to author new Pulse questions and requests". The same page says that, by default, Copilot capabilities in Viva Pulse are enabled for users with a premium Viva Pulse licence or a Microsoft Copilot licence, and that access is managed through Viva feature access management.

The roadmap item is **In development**, with a target of **May CY2026** and release phases of Preview and General Availability. That target month has passed and the record still shows In development, so treat the date as uncertain. The record lists Worldwide (Standard Multi-Tenant) only, on Teams and Surface Devices and Web.

## Why it matters

Copilot in Viva Pulse is on by default for licensed users, so once this ships, survey authors should find the drafting help without an admin turning it on. Expect managers to send AI-drafted questions to their teams. Tell them before rollout that they own every question they send, especially on sensitive topics such as wellbeing or management.

The main governance gap is which switch governs authoring. The one Copilot feature ID documented for Viva Pulse, **CopilotInVivaPulse**, is described as controlling report summaries. Microsoft has not said whether authoring will use the same ID or a new one. A tenant that turned off CopilotInVivaPulse to stop summaries may also be stopping authoring help, or may not.

## Risk assessment

**Data exposure**
- Microsoft has not described what Copilot reads to recommend questions, such as the author's prompt, earlier Pulse surveys or other Microsoft 365 content. The Learn page says only that Copilot gives users access to large language model technology with Microsoft Responsible AI protections. No privacy page specific to Copilot in Viva Pulse is published, unlike Viva Glint.

**Security & identity**
- No change to who can send surveys. Microsoft Learn says only users with a valid Viva Pulse licence can create and send Pulse requests, and Copilot capabilities follow the premium Pulse or Microsoft Copilot licence.

**Autonomy & actions**
- The roadmap describes Copilot recommending questions while the author builds the survey. Nothing in the record says Copilot sends a survey itself. Confirm in the preview that the author must review and send.

**Change & support**
- Authors will get questions they did not write. Where the Customization feature (**CustomizationControl**) is off, authors cannot add their own questions or edit stock questions. Microsoft has not said how Copilot's add and rewrite options behave under that setting.

## Cost and licensing

**Licence.** The Learn page *Set up Microsoft Copilot in Viva Pulse* says Copilot capabilities in Viva Pulse are enabled by default for users assigned a premium Viva Pulse licence, bought as part of Microsoft Viva Suite, Microsoft Viva Glint or Microsoft Viva Workplace Analytics and Employee Feedback, or assigned a Microsoft Copilot licence. *Viva Pulse licensing requirements* says only users with a valid licence can create and send Pulse requests.

**Meter.** Microsoft publishes no meter or separate charge for Copilot in Viva Pulse or for this authoring feature at the time of writing (December 2026).

**Indirect costs.** Admin time to review Viva feature access policies, and briefing for survey authors.

**Not yet published.** Whether authoring is included in all the licences above or only some of them.

## Scope

- **Users:** Viva Pulse survey authors with a premium Viva Pulse licence or a Microsoft Copilot licence (per Microsoft Learn).
- **Who configures it:** the feature table lists the Viva Pulse admin as the role that manages Copilot in Viva Pulse, Customization and the other Pulse features.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platforms:** Teams and Surface Devices, and Web.
- **Rollout:** Preview and General Availability are both listed. The target is May CY2026 and the status is In development.
- **Policy limits:** up to 10 policies per feature for users and groups, each assigned to up to 20 users or groups. Changes take up to 24 hours.

## Governance guidance

### Before rollout
- Check whether a Viva feature access policy for **Copilot in Viva Pulse** (CopilotInVivaPulse) exists for the tenant or for groups, and record its setting.
- Decide which author groups should get Copilot help in Pulse. Prepare a group policy for any that should not, using Copilot in Viva Pulse in Manage feature access.
- Check the **Customization** (CustomizationControl) policy, since it decides whether authors can add or edit questions at all.
- Brief managers who send Pulse surveys that they must review every Copilot-suggested question before sending.

### At rollout
- Confirm in a test account whether authoring help appears under the existing CopilotInVivaPulse policy or as a new feature in Get-VivaModuleFeature -ModuleId VivaPulse.
- Allow up to 24 hours after any policy change before testing again.

### After rollout
- Review the Viva feature access management change logs in Microsoft Purview for policy creation, updates and deletions.
- Review who holds a Viva Pulse licence in Active users, since only licensed users can send Pulse requests.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot in Viva Pulse is on, for the tenant, groups or users</strong><br><small>Tenant</small><br><small class="controls__note">Viva Pulse admin. Learn describes CopilotInVivaPulse as controlling Copilot report summaries; whether it covers authoring is not yet documented.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Manage feature access › Create a policy › app › feature › Access setting <a href="https://learn.microsoft.com/viva/control-access-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaPulse -FeatureId CopilotInVivaPulse -Name &lt;policy name&gt; -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/viva/manage-access-policies" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether authors can add their own questions or edit stock questions (Customization)</strong><br><small>Tenant</small><br><small class="controls__note">Viva Pulse admin. Existing control over question editing; not documented as governing Copilot suggestions.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Manage feature access › Create a policy › app › feature › Access setting <a href="https://learn.microsoft.com/viva/control-access-admin-center" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId VivaPulse -FeatureId CustomizationControl -Name &lt;policy name&gt; -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/viva/manage-access-policies" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users hold a Viva Pulse licence and can send Pulse requests</strong><br><small>User</small><br><small class="controls__note">Copilot in Viva Pulse is also enabled for users with a Microsoft Copilot licence, so this row does not cover them.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and apps › Licenses › Viva Pulse <a href="https://learn.microsoft.com/viva/pulse/get-started/licensing-requirements" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Copilot in Viva Pulse is managed by the Viva Pulse admin, and the feature table shows no user opt-out control for it. The most restrictive policy wins: user and group policies take precedence over the tenant policy, and within one level a disable beats an enable. Copilot policies can also be managed under Copilot settings in the Microsoft 365 admin center, and these stay in sync with Manage feature access. Microsoft Learn documents CopilotInVivaPulse as the control for Copilot-powered report summaries. It does not yet say whether the planned authoring help uses that feature ID. The licence row decides who can send Pulse requests; Microsoft Learn also says Copilot in Viva Pulse is enabled for Microsoft Copilot licence holders.

## Open questions

- Will Copilot authoring in Viva Pulse be controlled by the existing CopilotInVivaPulse feature ID or by a new feature ID? Watch the Granular access controls page for Viva Pulse.
- What does Copilot read when it recommends questions: only the author's prompt, or also earlier Pulse surveys and other Microsoft 365 content? Watch the Set up Microsoft Copilot in Viva Pulse page.
- Does Copilot's add and rewrite question help respect the Customization (CustomizationControl) setting when it is off?
- Does the roadmap's "work with M365 Copilot" mean inside the Viva Pulse app, inside Microsoft 365 Copilot, or both? Watch Message center for a rollout post.
- When will the preview start, given that the May CY2026 target has passed while the item is still In development?

<!-- rationale
risk: Low. Copilot suggests questions that the author still chooses to send, and Copilot in Viva Pulse is managed through Viva feature access policies at tenant, group and user level.
cost: Low. Microsoft Learn says Copilot in Viva Pulse comes with a premium Viva Pulse licence or a Microsoft Copilot licence; the cost the sources show is admin time and author communication.
impact: Medium. Pulse survey authors, usually managers and leaders, see the new Copilot options; survey recipients see the questions Copilot helped write.
-->

<!-- verifier-findings (2026-12-09, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Data exposure / absence: Microsoft has not described what Copilot reads to recommend questions, including whether it uses earlier Pulse surveys. | Found: In the future, we'll be bringing newer Copilot capabilities to author new Pulse questions and requests, along with question recommendation based on your Pulse series, etc. | Fix: Replace the first sentence of Data exposure with: "Microsoft Learn mentions future question recommendation based on your Pulse series." The source does not describe the complete input pipeline, but it does name Pulse series as a basis for recommendations. | Source: https://learn.microsoft.com/viva/pulse/copilot-in-pulse/configure-copilot-in-pulse
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Data exposure / behaviour: Viva Glint has a Copilot-specific privacy page. | Found: This article provides information about data, privacy, and security for Microsoft Copilot in Viva Glint | Fix: Remove the uncited comparison ", unlike Viva Glint"; alternatively cite https://learn.microsoft.com/viva/glint/setup/copilot-privacy in sources. | Source: https://learn.microsoft.com/viva/glint/setup/copilot-privacy
- [contradicted, minor] Governance guidance: After rollout; controls / consistency: Every control the governance checklist asks administrators to review appears in the controls table. | Found: Review the Viva feature access management change logs in Microsoft Purview for policy creation, updates and deletions. The table contains only Copilot access, Customization and licence assignment. | Fix: Remove the After rollout checklist bullet asking readers to review Microsoft Purview change logs: it has no corresponding control row. Do not add a row as part of this correction.
-->
