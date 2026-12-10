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
  - title: "Microsoft Planner for admins"
    url: "https://learn.microsoft.com/planner/planner-for-admins"
    kind: "learn"
  - title: "plannerPlan resource type"
    url: "https://learn.microsoft.com/graph/api/resources/plannerplan?view=graph-rest-beta"
    kind: "learn"
  - title: "Turn off Planner for your organization"
    url: "https://learn.microsoft.com/planner/disable-planner"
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
updated: "2026-12-10"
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
version: 2
verification:
  status: "held"
  date: "2026-12-10"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 43
  confirmed: 40
  unconfirmed: 1
  contradicted: 2
  attempts: 2
  hash: "22b94089f074668c5c842da8df63b151"
---

## What's changing

Microsoft plans to bring smart backgrounds to basic plans in the new Planner. The roadmap item describes smart backgrounds as a way to customise plans so that people can spot the right plan quickly, and states that the feature was part of the legacy Planner experience and is now being enabled for basic plans in the new Planner.

Microsoft Learn has no page for this feature itself. The [Planner service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-planner-service-description) lists **Smart backgrounds** under Customization as available with every Planner licence it compares, with the footnote that it is "currently available only in unified plans". The [Planner for admins](https://learn.microsoft.com/planner/planner-for-admins) page states that "Basic plans are now unified plans", so the two sources describe the same plans. Microsoft has not described how a background is chosen or applied, or what happens to existing plans.

The roadmap item is **In development**, with a target of **February CY2025**, for general availability on the web and in Teams, in the Worldwide (Standard Multi-Tenant) cloud. That target is long past at the time of writing (December 2026) while the record still says In development, and the service description already lists the feature as available in unified plans: the two disagree on whether it has shipped.

## Why it matters

For a service owner this is a change to how plans look, not to what Planner can reach or do. Its main cost is support: users who knew smart backgrounds from the legacy Planner may ask where they went, and this item is the answer.

Microsoft has not stated whether backgrounds are applied to plans automatically or only when someone chooses one, so it is not known whether existing plans change appearance on arrival. No source says that plan content, membership or permissions change.

## Risk assessment

**Data exposure**
- No change documented: the service description lists smart backgrounds as a customisation, and Microsoft Learn does not describe the feature reading or sharing any plan content.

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
- What does a smart background use to pick an image, such as the plan's name, and is any plan content processed to do so?
- Will premium plans get smart backgrounds too, or only basic (unified) plans?

<!-- rationale
risk: Low. Smart backgrounds are a visual customisation of a plan, listed under Customization in the Planner service description, and nothing Microsoft publishes describes new data access or actions.
cost: None. The Planner service description marks Smart backgrounds as available with Microsoft Planner included in Microsoft 365, as well as with Planner Plan 1, Planner and Project Plan 3 and Microsoft 365 Copilot.
impact: Low. People who use Planner see a new way to customise how a plan looks; administrators and other workloads are not affected.
-->

<!-- verifier-findings (2026-12-10, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing: second paragraph; Open questions: image selection / absence: Microsoft has not described how a smart background is chosen. | Found: Designer matches your plan title with high-quality background images | Fix: Replace 'Microsoft has not described how a background is chosen or applied, or what happens to existing plans.' with 'Microsoft has not stated whether existing plans acquire backgrounds automatically on arrival.' Remove the Open questions bullet asking what smart backgrounds use to pick an image; Microsoft Support documents that Designer matches the plan title to background images. | Source: https://support.microsoft.com/en-us/planner/personalize-your-plans-by-using-smart-backgrounds
- [contradicted, blocker] What's changing: second paragraph / absence: Microsoft has not described how a background is applied. | Found: Select the three-dots (...) next to the plan name at the top. 3. Select Plan details > Appearance. 4. Under Suggested backgrounds, select the image you want to use, and then select Save. | Fix: Replace the sentence claiming that selection, application and existing-plan behaviour are all undescribed with 'Microsoft has not stated whether existing plans acquire backgrounds automatically on arrival.' Microsoft Support documents manual application at https://support.microsoft.com/en-us/planner/personalize-your-plans-by-using-smart-backgrounds. | Source: https://support.microsoft.com/en-us/planner/personalize-your-plans-by-using-smart-backgrounds
- [unsupported, major] rationale: impact; Why it matters / behaviour: Administrators and other workloads are not affected by smart backgrounds. | Found: Searched: Planner "smart backgrounds" "data" "permissions"; "smart backgrounds"; Support: Planner smart backgrounds administrator disable. Read service description, Planner for admins and the Support guide; none states that administrators and all other workloads are unaffected. | Fix: Remove '; administrators and other workloads are not affected' from the impact rationale. In Why it matters, replace 'this is a change to how plans look, not to what Planner can reach or do' with 'this is a change to how plans look'.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Governance controls: paragraph after table / behaviour: Documented Planner PowerShell settings also cover features other than overall Planner access. | Found: Open PowerShell and run the following command to disable the conversion of basic plans to premium plan by users (it's enabled by default): Set-PlannerConfiguration -AllowDataFlowToDataverse $false | Fix: Add https://learn.microsoft.com/planner/allow-data-flow-to-dataverse to sources to support the statement that Planner PowerShell settings cover other features. | Source: https://learn.microsoft.com/planner/allow-data-flow-to-dataverse#overview
-->
