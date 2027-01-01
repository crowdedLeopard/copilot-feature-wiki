---
title: "Planner: smart backgrounds for basic plans in the new Planner"
slug: "planner-smart-backgrounds-for-basic-plans"
roadmapId: 475059
topic: "modern-work"
products: ["Planner"]
summary: "Smart backgrounds from the legacy Planner come to basic plans in the new Planner on the web and in Teams. Included with Planner; no documented feature-specific admin setting, and Microsoft has not stated whether existing plans change automatically."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Teams and Surface Devices","Web"]
targetDate: "February CY2025"
previewDate: null
risk: "low"
cost: "none"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Included with Planner in Microsoft 365: the Planner service description marks Smart backgrounds 'Yes' for Microsoft 365, Planner Plan 1, Planner and Project Plan 3 and Microsoft 365 Copilot, currently in unified plans only."
audiences: ["service-owner","end-user","change-adoption"]
tags: ["planner","personalisation","user-experience","teams"]
sources:
  - title: "Microsoft 365 Roadmap: Planner: Smart backgrounds for basic plans"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=475059"
    kind: "roadmap"
  - title: "Microsoft Planner service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description"
    kind: "learn"
  - title: "Microsoft Planner feature details"
    url: "https://learn.microsoft.com/planner/microsoft-planner-feature-details"
    kind: "learn"
  - title: "Microsoft Planner for admins"
    url: "https://learn.microsoft.com/planner/planner-for-admins"
    kind: "learn"
  - title: "plannerPlan resource type"
    url: "https://learn.microsoft.com/graph/api/resources/plannerplan?view=graph-rest-beta"
    kind: "learn"
  - title: "Turn off Planner for your organization"
    url: "https://learn.microsoft.com/planner/disable-planner"
    kind: "learn"
  - title: "Disable the conversion of basic plans by users into premium plans"
    url: "https://learn.microsoft.com/planner/allow-data-flow-to-dataverse"
    kind: "learn"
  - title: "Whether Planner is available (coarse alternative; not specific to smart backgrounds) (Teams admin center)"
    url: "https://learn.microsoft.com/microsoftteams/manage-planner-app"
    kind: "learn"
videos: []
related: ["planner-conditional-coloring","planner-custom-views-for-plans","planner-my-tasks-redesign"]
controls:
  - governs: "Whether Planner is available (coarse alternative; not specific to smart backgrounds)"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > Planner > Block"
      docs: "https://learn.microsoft.com/microsoftteams/manage-planner-app"
    api:
      kind: "powershell"
      call: "Set-PlannerConfiguration -IsPlannerAllowed $false"
      docs: "https://learn.microsoft.com/planner/disable-planner"
    note: "The PowerShell article covers basic plans in Planner in Teams and on the web, and all plans in other Planner endpoints, including mobile and connectors; it refers elsewhere for premium plans. Not a backgrounds-specific switch."
  - governs: "Tenant-wide switch for smart backgrounds in Planner"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-10"
updated: "2026-12-23"
roadmapModified: "2025-01-17T23:15:23"
changes:
  - date: "2026-12-10"
    note: "New briefing: smart backgrounds return for basic plans in the new Planner; included with Planner in Microsoft 365, with no setting of their own."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 39 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-10"
    note: "Corrected the scope of the PowerShell Planner switch (basic plans in Teams and web, other endpoints; not premium plans) and removed the claim that no admin action is needed."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 43 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-10"
    note: "Corrected: removed the claim that Microsoft has not described how a background is chosen or applied, and the matching open question; narrowed the gap to whether existing plans get backgrounds automatically; dropped the claim that administrators and other workloads are unaffected."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 43 statements confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 44 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-23"
    note: "Corrected: Microsoft Learn does describe smart backgrounds (themed backgrounds with suggestions based on the plan's name or content); replaced the Data exposure bullet and the risk rationale to match."
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 43 statements confirmed"
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 44 statements confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 44 statements confirmed"
version: 4
verification:
  status: "verified"
  date: "2027-01-01"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 44
  confirmed: 44
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "53ee7f0f49ffad7dac664991cb41a1eb"
---

## What's changing

Microsoft plans to bring smart backgrounds to basic plans in the new Planner. The roadmap item describes smart backgrounds as a way to customise plans so that people can spot the right plan quickly, and states that the feature was part of the legacy Planner experience and is now being enabled for basic plans in the new Planner.

Microsoft Learn describes smart backgrounds as themed visual backgrounds, with suggestions based on the plan's name or content ([Microsoft Planner feature details](https://learn.microsoft.com/planner/microsoft-planner-feature-details)). The [Planner service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description) lists **Smart backgrounds** under Customization as available with every Planner licence it compares, with the footnote that it is "currently available only in unified plans". The [Planner for admins](https://learn.microsoft.com/planner/planner-for-admins) page states that "Basic plans are now unified plans", so the two sources describe the same plans. Microsoft has not stated whether existing plans acquire backgrounds automatically on arrival.

The roadmap item is **In development**, with a target of **February CY2025**, for general availability on the web and in Teams, in the Worldwide (Standard Multi-Tenant) cloud. That target is long past at the time of writing (December 2026) while the record still says In development, and the service description already lists the feature as available in unified plans: the two disagree on whether it has shipped.

## Why it matters

For a service owner this is a change to how plans look. Its main cost is support: users who knew smart backgrounds from the legacy Planner may ask where they went, and this item is the answer.

Microsoft has not stated whether backgrounds are applied to plans automatically or only when someone chooses one, so it is not known whether existing plans change appearance on arrival. No source says that plan content, membership or permissions change.

## Risk assessment

**Data exposure**
- Microsoft describes background suggestions as based on the plan's name or content ([Microsoft Planner feature details](https://learn.microsoft.com/planner/microsoft-planner-feature-details)).

**Security & identity**
- No change: no new permission, role or sign-in is described for this feature.

**Autonomy & actions**
- No change documented: nothing Microsoft publishes describes the feature acting on tasks or plans.

**Change & support**
- Users may notice plans looking different, or ask how to set a background. Microsoft has not stated whether backgrounds appear without anyone choosing them, so brief the service desk before it lands.
- Microsoft Learn documents no Planner setting that turns smart backgrounds off on their own at the time of writing (December 2026). The Planner switches Learn documents disable broader Planner access within each control's documented scope.

## Cost and licensing

**Licence.** The [Planner service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description) marks Smart backgrounds "Yes" for Microsoft Planner included in Microsoft 365, Planner Plan 1, Planner and Project Plan 3 and Microsoft 365 Copilot, and footnotes it as currently available only in unified plans, which "All users with Microsoft 365, Planner Plan 1, Planner and Project Plan 3, or Microsoft 365 Copilot can use". The [Planner for admins](https://learn.microsoft.com/planner/planner-for-admins) page lists the subscriptions that include Planner, among them Microsoft 365 Business Basic and Office 365 E1, E3 and E5.

**Meter.** The service description lists no meter for this feature.

**Indirect cost.** Expect a little service-desk and communications time.

## Scope

- **Users:** anyone who uses basic (now unified) plans in Planner with a licence that includes Planner.
- **Platforms:** web, and Teams and Surface devices, as the roadmap record lists them.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant) only.
- **Plan types:** basic plans, which the Planner for admins page says are now unified plans. The roadmap item does not mention premium plans.
- **Configuration:** no admin role or setting is described for this feature.

## Governance guidance

### Before rollout
- Check in Planner on the web whether smart backgrounds already appear in your basic plans, since the service description already lists them for unified plans.
- Add a line to your Planner end-user guidance that smart backgrounds have returned in the new Planner.

### At rollout
- Tell the service desk that plan backgrounds are a cosmetic customisation with no documented tenant setting of their own, and that Microsoft Learn documents no way to switch them off for everyone short of disabling broader Planner access.

### After rollout
- Watch Message center for a post on this item that states whether backgrounds are applied automatically to existing plans.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Planner is available (coarse alternative; not specific to smart backgrounds)</strong><br><small>Tenant</small><br><small class="controls__note">The PowerShell article covers basic plans in Planner in Teams and on the web, and all plans in other Planner endpoints, including mobile and connectors; it refers elsewhere for premium plans. Not a backgrounds-specific switch.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › Planner › Block <a href="https://learn.microsoft.com/microsoftteams/manage-planner-app" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-PlannerConfiguration -IsPlannerAllowed $false</code> <a href="https://learn.microsoft.com/planner/disable-planner" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch for smart backgrounds in Planner</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting specific to smart backgrounds at the time of writing (December 2026). The Planner PowerShell settings documented on Learn cover broader Planner access and other features, and the Microsoft Graph plannerPlan resource lists no background property. The coarse control in the table disables broader Planner access within each control's documented scope, not backgrounds, and is not a proportionate response to a cosmetic change. The Turn off Planner page addresses the PowerShell command to global admins.

## Open questions

- Are smart backgrounds applied to existing basic plans automatically, or only when a plan member chooses one? Watch Message center and the Planner support pages.
- Has the feature already shipped? The roadmap record says In development with a February CY2025 target, while the Planner service description lists it as available in unified plans.
- Will premium plans get smart backgrounds too, or only basic (unified) plans?

<!-- rationale
risk: Low. Smart backgrounds are a visual customisation of a plan, listed under Customization in the Planner service description.
cost: None. The Planner service description marks Smart backgrounds as available with Microsoft Planner included in Microsoft 365, as well as with Planner Plan 1, Planner and Project Plan 3 and Microsoft 365 Copilot.
impact: Low. People who use Planner see a new way to customise how a plan looks.
-->
