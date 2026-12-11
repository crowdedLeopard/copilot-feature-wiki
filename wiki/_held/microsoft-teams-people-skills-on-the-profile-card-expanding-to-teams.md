---
title: "Microsoft Teams: People Skills shown on the profile card in Teams"
slug: "microsoft-teams-people-skills-on-the-profile-card-expanding-to-teams"
roadmapId: 552588
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Skills from People Skills, including AI-inferred ones, now show on the Teams profile card on desktop and Mac. Visibility follows tenant People Skills policies, so check them before more colleagues see skills in Teams."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac"]
targetDate: "March CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "high"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "People Skills comes with Microsoft Copilot or Viva licences and needs no separate licence. Skills on the Microsoft 365 profile card are listed for the base Microsoft 365 E3/E5 SKUs, Microsoft Copilot, Viva Suite, Viva Insights and Viva Learning. AI inferencing depends on the plan."
audiences: ["m365-admin","compliance","change-adoption"]
tags: ["teams","people-skills","user-profiles","viva-feature-access-management","privacy","powershell"]
sources:
  - title: "Overview of People Skills"
    url: "https://learn.microsoft.com/copilot/manage/people-skills-overview"
    kind: "learn"
  - title: "Privacy, sharing, and access controls in People Skills"
    url: "https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls"
    kind: "learn"
  - title: "Set up People Skills"
    url: "https://learn.microsoft.com/copilot/manage/people-skills-setup"
    kind: "learn"
  - title: "Add-VivaModuleFeaturePolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 552588"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=552588"
    kind: "roadmap"
videos: []
related: ["user-profiles","viva-feature-access-management","microsoft-teams-badges-in-profile-card-in-teams","microsoft-teams-new-organization-chart-in-the-profile-card-for-web-and-desktop"]
controls:
  - governs: "Whether People Skills experiences, including skills on the profile card, are on for users"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Feature access management > People Skills > Add policy > Apps and services > Feature > Access setting"
      docs: "https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId PeopleSkills -FeatureId SkillsUserExperienceControl -Name <policy name> -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls"
    note: "Feature: People Skills user experiences. Can be scoped to tenant, groups or users. Turning it off permanently deletes affected users' skills data."
  - governs: "Whether a user's skills show to colleagues on profile cards by default"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Feature access management > People Skills > Add policy > Apps and services > Feature > Access setting"
      docs: "https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId PeopleSkills -FeatureId SkillsProfileVisibility -Name <policy name> -IsFeatureEnabled $true -IsUserControlEnabled $true -IsUserOptedInByDefault $false -Everyone"
      docs: "https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls"
    note: "Feature: Skills Profile Visibility. Soft disable only; users can always opt in. Does not affect sharing with Viva Learning."
  - governs: "Whether AI-inferred skills show to colleagues on profile cards"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Feature access management > People Skills > Add policy > Apps and services > Feature > Access setting"
      docs: "https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId PeopleSkills -FeatureId ShowAISkills -Name <policy name> -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls"
    note: "Feature: Show AI-Inferred skills. IsFeatureEnabled $false is the hard-disable mode."
  - governs: "Whether administrator-imported skills show to colleagues on profile cards"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Feature access management > People Skills > Add policy > Apps and services > Feature > Access setting"
      docs: "https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId PeopleSkills -FeatureId ShowOrgAddedSkills -Name <policy name> -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls"
    note: "Feature: Show Imported Skills (organisation-added skills)."
  - governs: "Whether AI generates skills for users' profiles"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Feature access management > People Skills > Add policy > Apps and services > Feature > Access setting"
      docs: "https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId PeopleSkills -FeatureId SkillsInferencing -Name <policy name> -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls"
    note: "Feature: Skills AI Inferencing. Hard disable stops new AI-generated skills; soft disable lets users opt in."
  - governs: "Teams-only switch to hide skills on the Teams profile card"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents only the People Skills controls, which apply to every profile card surface (December 2026)."
confidence: "medium"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-04-07T23:15:03"
changes:
  - date: "2026-12-11"
    note: "New briefing: People Skills on the Teams profile card, with the Feature access management policies and cmdlets that decide which skills colleagues see."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 67 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-11"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 67
  confirmed: 65
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "65e19c63dd4f276836ec68b7dbb38369"
---

## What's changing

Skills from People Skills now appear on the Microsoft 365 profile card inside Microsoft Teams. People Skills is Microsoft's AI-driven service that builds a skills profile for each user. Colleagues can see a person's skills from their card in Teams, and users can manage their own skills profile from there, as the roadmap item describes. Microsoft Learn's People Skills overview now lists Teams among the apps where the profile card shows skills, alongside the new Outlook for Windows, Outlook on the web, Microsoft Copilot, Office.com, SharePoint and People Companion.

The card shows three kinds of skill. AI-inferred skills appear in grey, skills the user has confirmed appear in blue with a checkmark, and there are also skills an administrator imported from another talent system. Which of these colleagues see depends on the tenant's People Skills controls, not on anything set in Teams. Those controls default to showing all three kinds to colleagues, and each user can opt out.

The roadmap item's status is **Launched**, with a target of March CY2026, for Desktop and Mac in the Worldwide (Standard Multi-Tenant) cloud. Release phases are General Availability and Targeted Release.

## Why it matters

Teams adds another place, and in most organisations a busy one, where colleagues open each other's profile cards and so see their skills. AI-inferred skills are generated from a user's Microsoft 365 activity and role and shown to colleagues before the user has confirmed them. Under the default policies, a user's skills show to colleagues without further administrator action. In organisations with a works council or regional privacy rules, or where some staff have not been told that skills are inferred, this is the moment to check the People Skills policies.

The controls are not in the Teams admin center. They are Feature access management policies for People Skills, and they apply to every profile card surface at once. No setting hides skills in Teams only.

## Risk assessment

**Data exposure**
- AI-inferred, confirmed and imported skills are visible to colleagues on profile cards by default (**Skills Profile Visibility** is soft enabled). Teams adds a widely used surface for the same data. Set Skills Profile Visibility, **Show AI-Inferred skills** or **Show Imported Skills** to an Off setting to narrow what colleagues see.
- Users who are switched off with the People Skills user experiences control may still see skills of enabled colleagues on profile cards and in Copilot. Microsoft documents this behaviour.

**Security & identity**
- Skills show to colleagues within the organisation, as the visibility control describes. Skills Profile Visibility has no hard-disable mode, so each user can always opt in to sharing their own skills.

**Autonomy & actions**
- AI inferencing adds skills to profiles on the user's behalf. It is on by default for eligible Copilot and Viva users, and it can be soft or hard disabled with the **Skills AI Inferencing** control.

**Change & support**
- Where People Skills is deployed, skills held in the User Profile Application (UPA), shown under About Me, are hidden from the profile card and editor and replaced by People Skills. Expect questions from users whose old skills disappear.
- Turning the People Skills user experiences control off permanently deletes the affected users' skills data, and re-enabling does not restore it.

## Cost and licensing

Microsoft's People Skills overview says the service *comes with your Microsoft Copilot or Viva licenses and doesn't need a separate license*. Its licence table lists **Skills on M365 profile card** for the base Microsoft 365 E3/E5 SKUs, Microsoft Copilot, Viva Suite, Viva Insights and Viva Learning.

- **People Skills - Foundation** service plan (Microsoft 365 commercial customers without a Microsoft Copilot licence, excluding education and government) gives People Skills without AI inferencing.
- **People Skills - Advanced** service plan (Viva customers) includes AI inferencing.
- AI inferencing is not on by default for Microsoft 365 commercial users. Tenants with Microsoft Copilot licences can opt Microsoft 365 E3 and E5 users in.

Microsoft documents no meter for People Skills. The indirect cost is admin time to review policies, consult works councils where needed, and brief users.

## Scope

- **Users:** Teams users on Desktop and Mac (as the roadmap record lists) in tenants where People Skills is in use. People Skills is available in the Microsoft 365 commercial public cloud, excluding education.
- **Cloud:** the roadmap record lists Worldwide (Standard Multi-Tenant) only.
- **Roles:** the AI administrator and Knowledge administrator roles can set up People Skills. Add-VivaModuleFeaturePolicy needs Global Administrator or the roles assigned at the feature level.
- **Policy scope:** each Feature access management policy can target the tenant, or up to 20 users or groups in total. Where policies overlap, the most restrictive applies.
- **Propagation:** policy changes take up to 24 hours to complete and up to 72 hours to reach every experience.

## Governance guidance

### Before rollout
- Check existing People Skills policies in the Microsoft 365 admin center (Settings > Viva > Settings > Feature access management > People Skills), or run Get-VivaModuleFeaturePolicy -ModuleId PeopleSkills -FeatureId SkillsUserExperienceControl (and the other FeatureIds).
- Decide with HR, privacy and works council contacts whether AI-inferred skills should show to colleagues. If not, set **Show AI-Inferred skills** to Off for the affected groups.
- Identify regions or groups where skill sharing must default to off, and apply a soft-disable **Skills Profile Visibility** policy to them.
- Find any process that depends on UPA skills (About Me or the UPA skills field), because those are hidden from the card where People Skills is deployed.

### At rollout
- Tell users that skills now show on their Teams profile card, that grey skills are AI-inferred, and that they can opt out of sharing or of AI inferencing in their Microsoft 365 profile editor.
- Allow up to 72 hours after any policy change before judging whether Teams cards reflect it.

### After rollout
- Spot-check profile cards in Teams for users under each policy, including users whose People Skills experiences are off.
- Review the policies in force on the People Skills settings page (Settings > Viva > Data Management > People Skills > Settings).
- Use the People Skills user experiences control to switch users off only after accepting that it permanently deletes their skills data.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether People Skills experiences, including skills on the profile card, are on for users</strong><br><small>Tenant</small><br><small class="controls__note">Feature: People Skills user experiences. Can be scoped to tenant, groups or users. Turning it off permanently deletes affected users' skills data.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Feature access management › People Skills › Add policy › Apps and services › Feature › Access setting <a href="https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId PeopleSkills -FeatureId SkillsUserExperienceControl -Name &lt;policy name&gt; -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a user's skills show to colleagues on profile cards by default</strong><br><small>Tenant</small><br><small class="controls__note">Feature: Skills Profile Visibility. Soft disable only; users can always opt in. Does not affect sharing with Viva Learning.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Feature access management › People Skills › Add policy › Apps and services › Feature › Access setting <a href="https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId PeopleSkills -FeatureId SkillsProfileVisibility -Name &lt;policy name&gt; -IsFeatureEnabled $true -IsUserControlEnabled $true -IsUserOptedInByDefault $false -Everyone</code> <a href="https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether AI-inferred skills show to colleagues on profile cards</strong><br><small>Tenant</small><br><small class="controls__note">Feature: Show AI-Inferred skills. IsFeatureEnabled $false is the hard-disable mode.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Feature access management › People Skills › Add policy › Apps and services › Feature › Access setting <a href="https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId PeopleSkills -FeatureId ShowAISkills -Name &lt;policy name&gt; -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether administrator-imported skills show to colleagues on profile cards</strong><br><small>Tenant</small><br><small class="controls__note">Feature: Show Imported Skills (organisation-added skills).</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Feature access management › People Skills › Add policy › Apps and services › Feature › Access setting <a href="https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId PeopleSkills -FeatureId ShowOrgAddedSkills -Name &lt;policy name&gt; -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether AI generates skills for users' profiles</strong><br><small>Tenant</small><br><small class="controls__note">Feature: Skills AI Inferencing. Hard disable stops new AI-generated skills; soft disable lets users opt in.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Feature access management › People Skills › Add policy › Apps and services › Feature › Access setting <a href="https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId PeopleSkills -FeatureId SkillsInferencing -Name &lt;policy name&gt; -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Teams-only switch to hide skills on the Teams profile card</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents only the People Skills controls, which apply to every profile card surface (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

All People Skills controls are Feature access management policies. They apply to every app that shows the profile card, so they cannot treat Teams differently from Outlook or SharePoint. They form a hierarchy. **People Skills user experiences** is the parent of every other control. **Skills Profile Visibility** is the parent of **Show AI-Inferred skills** and **Show Imported Skills**. Turning a parent off turns its children off too.

Skills Profile Visibility cannot be hard disabled; users can always opt themselves in. It also does not stop skills data going to Viva Learning where the tenant holds a Viva Learning licence. Soft Enable and Soft Disable policies in PowerShell need Exchange PowerShell version 3.8.0. The cmdlet allows up to 10 policies per feature plus one tenant-wide policy.

## Open questions

- Do skills appear on Teams profile cards in a tenant where no administrator has completed People Skills setup? Watch the People Skills setup page on Microsoft Learn.
- Will Teams on the web and on mobile show skills on the profile card? The roadmap record lists Desktop and Mac only.
- Will Microsoft add a way to hide skills on the Teams profile card while keeping them in Outlook and SharePoint? Watch Message center and the People Skills controls page.
- When will shared UPA skills be migrated into People Skills, so they show on the Teams card again? Microsoft says only that this happens at a future date.

<!-- rationale
risk: Medium. Skills, including AI-inferred ones, are visible to colleagues by default on profile cards, and Teams adds a heavily used place to see them. Feature access management policies can hide or switch them off.
cost: Low. Microsoft says People Skills comes with Microsoft Copilot or Viva licences and needs no separate licence. The cost is admin time to review visibility and inferencing policies and to brief staff.
impact: High. Every Teams desktop and Mac user who opens a colleague's profile card can see that person's shared skills. Users with People Skills also see and manage their own skills there.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Scope: Policy scope / behaviour: Where policies overlap, the most restrictive applies. | Found: Access level precedence Policies are evaluated in this order: 1. Specific people or group policies 2. Tenant-wide (organization-wide) policies Example: This means that if a user is included in both a group-level and an organization-wide policy, the group-level policy takes priority. | Fix: Replace 'Where policies overlap, the most restrictive applies.' with 'Specific user or group policies take priority over tenant-wide policies. Among applicable policies at the same access level, the most restrictive mode applies.' See https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls#policy-precedence. | Source: https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls
- [unsupported, blocker] Why it matters; Governance controls / absence: No setting can hide skills in Teams only or treat Teams differently from Outlook and SharePoint. | Found: Searched: People Skills Teams profile card hide skills Teams only Set-CsTeams Microsoft Graph profileCardProperty settings. Read People Skills controls and overview plus Graph/profile-card customization excerpts; none states that Teams-specific configuration is impossible. | Fix: Replace 'No setting hides skills in Teams only.' with 'Microsoft Learn does not document a Teams-only skills visibility setting as of December 2026.' Replace 'They apply to every app that shows the profile card, so they cannot treat Teams differently from Outlook or SharePoint.' with 'The documented People Skills policies apply across Microsoft 365 profile-card surfaces; a Teams-only policy is not documented as of December 2026.'
-->
