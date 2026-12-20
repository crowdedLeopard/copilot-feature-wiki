---
title: "Microsoft 365 Copilot: People Skills AI skill inferencing for Microsoft 365 E3 and E5 users"
slug: "m365-copilot-people-skills-expanded-ai-inferencing-for-e3-e5-users"
roadmapId: 548643
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Tenants with at least one Microsoft Copilot licence can switch on AI-inferred skills for all Microsoft 365 E3/E5 users. It is off by default, so admins decide whether to opt in, after checking privacy and works council needs."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft states People Skills comes with Microsoft Copilot or Viva licences and needs no separate licence. Inferencing for Microsoft 365 E3/E5 users is an opt-in for tenants with at least one Microsoft Copilot licence; Office 365 E3/E5 users are not eligible."
audiences: ["m365-admin","compliance","change-adoption"]
tags: ["people-skills","m365-copilot","user-profiles","viva-feature-access-management","privacy","viva-insights","m365-admin-center","licensing"]
sources:
  - title: "Microsoft 365 Roadmap 548643"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=548643"
    kind: "roadmap"
  - title: "Manage your skills library in People Skills"
    url: "https://learn.microsoft.com/copilot/manage/people-skills-manage-skills-library"
    kind: "learn"
  - title: "Overview of People Skills"
    url: "https://learn.microsoft.com/copilot/manage/people-skills-overview"
    kind: "learn"
  - title: "People Skills AI Inference engine"
    url: "https://learn.microsoft.com/copilot/manage/people-skills-ai-inferencing"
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
videos: []
related: ["m365-copilot-people-skills-removal-and-deletion-admin-control","viva-feature-access-management","m365-admin-center-data-quality-report-for-profile-data"]
controls:
  - governs: "Whether AI skill inferencing is on for all Microsoft 365 E3/E5 licensed users"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Settings > Data access > People Skills in Microsoft Copilot > Settings > Manage skill inferencing by AI"
      docs: "https://learn.microsoft.com/copilot/manage/people-skills-manage-skills-library"
    api: null
    note: "Check the box for E3 and E5 licensed users. Needs People Skills set up and at least one Microsoft Copilot licence in the tenant."
  - governs: "Whether AI can infer skills for selected users or groups (Skills AI Inferencing)"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Feature access management > People Skills > Add policy"
      docs: "https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId PeopleSkills -FeatureId SkillsInferencing -Name <policy name> -IsFeatureEnabled $false -GroupIds <groups>"
      docs: "https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls"
    note: "In the policy, select Feature Skills AI Inferencing and an Access setting; Off is a hard disable. Up to 20 users or groups per policy."
  - governs: "Whether AI-inferred skills are shown to colleagues and shared with other Microsoft 365 apps"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Feature access management > People Skills > Add policy"
      docs: "https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId PeopleSkills -FeatureId ShowAISkills -Name <policy name> -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls"
    note: "In the policy, select the Show AI-Inferred skills feature. Child of Skills Profile Visibility."
  - governs: "Whether People Skills user experiences are on for selected users (parent of all controls)"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Feature access management > People Skills > Add policy"
      docs: "https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId PeopleSkills -FeatureId SkillsUserExperienceControl -Name <policy name> -IsFeatureEnabled $false -GroupIds <groups>"
      docs: "https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls"
    note: "Turning this off permanently deletes the affected users' skills data."
  - governs: "Whether People Skills data, including unconfirmed AI-inferred skills, is shared with Viva Insights"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Data management > People Skills > Settings > People Skills in Viva Insights > Allow skills in Viva Insights"
      docs: "https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls"
    api: null
    note: "Historical data remains in Viva Insights after sharing is turned off."
confidence: "high"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-02-12T00:15:53"
changes:
  - date: "2026-11-29"
    note: "New briefing on opting Microsoft 365 E3/E5 users into People Skills AI skill inferencing, with the checkbox and Feature access management controls."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 65 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 66 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-20"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 66
  confirmed: 64
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "3354b626d7c4fef4801e7bb8dd3d2400"
---

## What's changing

People Skills can now use AI to infer skills for users licensed for Microsoft 365 E3 or E5, not only for Microsoft 365 Copilot and Viva users. An administrator turns it on with a checkbox in the Microsoft 365 admin center, and it then applies to all Microsoft 365 E3/E5 licensed users in the organisation. The [Manage your skills library](https://learn.microsoft.com/copilot/manage/people-skills-manage-skills-library) page states that AI-powered skill inferencing is on by default for Copilot and Viva users and off by default for Microsoft 365 E3/E5 licensed users. Office 365 E3 and E5 licences are not eligible.

The inference engine uses Microsoft 365 profile and activity signals from Microsoft Graph, including documents, emails, chats and meetings, and matches them to the tenant's skills library ([People Skills AI Inference engine](https://learn.microsoft.com/copilot/manage/people-skills-ai-inferencing)). AI-generated skills show on the user's Microsoft 365 profile card in grey and are visible to others in the organisation. For E3/E5 users, Microsoft says inferred skills may take up to 15 days to appear and are then refreshed typically every 180 days; the inference engine page gives a general refresh cycle of typically every 30 days. The two pages differ.

The control needs People Skills to be set up in the tenant and at least one Microsoft Copilot licence. The roadmap item lists the change as Launched (General Availability), with a February CY2026 target, for Worldwide (Standard Multi-Tenant) on Desktop and Web.

## Why it matters

This is a decision, not a rollout. The setting is off by default, so Microsoft 365 E3/E5 users get no AI-inferred skills unless an administrator ticks the box. Ticking it is a tenant-wide choice: Microsoft says it turns on inferencing for all Microsoft 365 E3/E5 licensed users in the organisation. To leave groups out, the controls page documents Feature access management policies that turn AI inferencing off for selected users or groups.

The gain Microsoft describes is better skills coverage for workforce analytics and People queries in Copilot and agents. The price is that an AI model processes the mail, files, chats and meetings of a much larger population and labels people with skills their colleagues can see. Organisations with works councils or regional privacy obligations should treat the checkbox as a change to employee data processing and clear it with those stakeholders first.

## Risk assessment

**Data exposure**
- Inferred skills come from profile, job title and activity signals, including documents, emails, chats and meetings; the engine does not consider activity older than 90 days. Skills an admin marks as AI-restricted are not added to profiles by AI, which is the control for sensitive skill names.
- With Skills profile visibility and Show AI-inferred skills at their soft-enabled defaults, inferred skills are visible on profile cards and shared with other Microsoft 365 applications. The Show AI-inferred skills policy (row 3) hides them.
- If sharing with Viva Insights is allowed, AI-inferred skills that a user has not confirmed are sent to Viva Insights, and historical data stays there after sharing is turned off (row 5).

**Security & identity**
- The admin roles are the exposure point: AI administrator and Knowledge administrator can set up People Skills, and Feature access management policies need Global Administrator or the roles assigned at feature level.

**Autonomy & actions**
- The engine adds skills to profiles on users' behalf. Users can confirm a skill (shown in blue with a checkmark) or opt out of AI inferencing in their Microsoft 365 profile editor. Microsoft says inferred skills are not intended to be a comprehensive reflection of a person's capabilities, so expect some inaccurate labels.

**Change & support**
- Expect questions from E3/E5 users when unconfirmed skills appear on their cards in the 15 days after the switch.
- Turning off People Skills user experiences for a user permanently deletes that user's skills data, so use the Skills AI Inferencing policy (row 2), not the parent control (row 4), to pause inferencing.

## Cost and licensing

**Licence.** The [Overview of People Skills](https://learn.microsoft.com/copilot/manage/people-skills-overview) states that People Skills comes with Microsoft Copilot or Viva licences and does not need a separate licence. Its licensing table marks Skills inferencing as "Opt-in available" for the Microsoft 365 E3/E5 base SKU. The [Manage your skills library](https://learn.microsoft.com/copilot/manage/people-skills-manage-skills-library) page says the control is available only to tenants with at least one Microsoft Copilot licence, and that only Microsoft 365 E3 and E5 licences are eligible, not Office 365 E3 and E5.

**Meter.** The People Skills licensing section names no meter or per-user charge for inferencing at the time of writing (November 2026).

**Indirect costs.** Admin time to set up People Skills if it is not already set up, to agree the decision with privacy and works council stakeholders, and to answer users' questions about skills that appear on their profiles.

## Scope

- **Users:** Microsoft 365 E3 and E5 licensed users. Office 365 E3 and E5 are not eligible. Copilot and Viva users already have inferencing on by default.
- **Tenant prerequisites:** People Skills set up, and at least one Microsoft Copilot licence.
- **Roles:** the setup page names AI administrator and Knowledge administrator as the roles that can set up People Skills. The E3/E5 section names no role for the checkbox.
- **Clouds:** Worldwide (Standard Multi-Tenant) on the roadmap item. The overview says People Skills is available in the Microsoft 365 commercial public cloud, excluding EDU.
- **Platforms:** Desktop and Web, per the roadmap item.

## Governance guidance

### Before rollout
- Decide with privacy, HR and works council representatives whether AI may infer skills from the email, files, chats and meetings of all Microsoft 365 E3/E5 users.
- Check which users hold Microsoft 365 E3/E5 rather than Office 365 E3/E5, since only Microsoft 365 licences are eligible.
- Create Feature access management policies that set Skills AI Inferencing to Off for groups that must be excluded (row 2), and allow up to 72 hours for them to take effect before ticking the checkbox.
- Mark confidential or sensitive skills as AI-restricted in the skills library.

### At rollout
- Tick the E3/E5 checkbox under Manage skill inferencing by AI (row 1).
- Tell E3/E5 users that inferred skills may appear on their profile cards within 15 days, and how to confirm them or opt out in the profile editor.
- Decide whether Allow skills in Viva Insights should stay on now that more users have inferred skills (row 5).

### After rollout
- Sample E3/E5 users' profile cards after 15 days to check that inferred skills are appearing and plausible.
- Set the Show AI-inferred skills policy to Off for groups whose unconfirmed skills colleagues should not see (row 3).
- Untick the checkbox (row 1) if the organisation decides to stop inferencing for E3/E5 users.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether AI skill inferencing is on for all Microsoft 365 E3/E5 licensed users</strong><br><small>Tenant</small><br><small class="controls__note">Check the box for E3 and E5 licensed users. Needs People Skills set up and at least one Microsoft Copilot licence in the tenant.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Settings › Data access › People Skills in Microsoft Copilot › Settings › Manage skill inferencing by AI <a href="https://learn.microsoft.com/copilot/manage/people-skills-manage-skills-library" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether AI can infer skills for selected users or groups (Skills AI Inferencing)</strong><br><small>Group</small><br><small class="controls__note">In the policy, select Feature Skills AI Inferencing and an Access setting; Off is a hard disable. Up to 20 users or groups per policy.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Feature access management › People Skills › Add policy <a href="https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId PeopleSkills -FeatureId SkillsInferencing -Name &lt;policy name&gt; -IsFeatureEnabled $false -GroupIds &lt;groups&gt;</code> <a href="https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether AI-inferred skills are shown to colleagues and shared with other Microsoft 365 apps</strong><br><small>Group</small><br><small class="controls__note">In the policy, select the Show AI-Inferred skills feature. Child of Skills Profile Visibility.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Feature access management › People Skills › Add policy <a href="https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId PeopleSkills -FeatureId ShowAISkills -Name &lt;policy name&gt; -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether People Skills user experiences are on for selected users (parent of all controls)</strong><br><small>Group</small><br><small class="controls__note">Turning this off permanently deletes the affected users' skills data.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Feature access management › People Skills › Add policy <a href="https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId PeopleSkills -FeatureId SkillsUserExperienceControl -Name &lt;policy name&gt; -IsFeatureEnabled $false -GroupIds &lt;groups&gt;</code> <a href="https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether People Skills data, including unconfirmed AI-inferred skills, is shared with Viva Insights</strong><br><small>Tenant</small><br><small class="controls__note">Historical data remains in Viva Insights after sharing is turned off.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Data management › People Skills › Settings › People Skills in Viva Insights › Allow skills in Viva Insights <a href="https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- The E3/E5 checkbox (row 1) turns inferencing on for all Microsoft 365 E3/E5 licensed users in the organisation. Microsoft Learn documents no PowerShell or Microsoft Graph setting for it at the time of writing (November 2026).
- The Feature access management controls (rows 2 to 4) can be scoped to the tenant, groups or users, with up to 20 users or groups per policy. Microsoft's page says the most restrictive policy takes effect when several apply, that group-level policies take priority over organisation-wide ones, and that hard disable outranks the other modes.
- People Skills user experiences (row 4) is the parent of all other controls. Turning it off for users permanently deletes their confirmed, AI-inferred and imported skills, and lost data is not restored if they are re-enabled.
- The Soft Enable and Soft Disable modes need Exchange PowerShell version 3.8.0. Feature access management changes take up to 24 hours, and up to 72 hours end to end.
- Microsoft does not describe how the E3/E5 checkbox combines with Skills AI Inferencing policies.

## Open questions

- Which admin role can change the E3/E5 checkbox? Its section names none; watch the Manage your skills library page.
- How does the checkbox combine with Skills AI Inferencing policies: can E3/E5 users opt themselves in while it is off, and does a Soft Disable policy keep them opted out once it is on?
- Which refresh cycle applies to E3/E5 users: typically every 180 days (E3/E5 section) or every 30 days (inference engine page)?
- If the checkbox is later unticked, are E3/E5 users' existing inferred skills removed from their profiles or left in place?
- Will Microsoft publish a PowerShell or Graph setting for the checkbox, so it can be audited by script?

<!-- rationale
risk: Low. The setting is off by default for Microsoft 365 E3/E5 users, so nothing is inferred until an admin opts in; once on, it covers every such user and draws on their email, documents, chats and meetings.
cost: Low. Microsoft states People Skills needs no separate licence, and the E3/E5 control needs at least one Microsoft Copilot licence in the tenant. The cost is admin and communication time.
impact: Medium. Nobody notices until an admin opts in; after that every Microsoft 365 E3/E5 user's profile card can gain AI-inferred skills that colleagues see by default.
-->

<!-- verifier-findings (2026-12-20, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[2].api; controls[2].scope; Governance controls: row 3; Governance guidance: After rollout / command: The -Everyone call shown alongside the group-scoped Show AI-Inferred skills control implements disabling sharing for selected groups. | Found: The Everyone switch specifies that the policy applies to all users in the organization. The GroupIds parameter specifies the email addresses or security group object IDs (GUIDs) of groups that the updated policy applies to. | Fix: Replace controls[2].api.call and its rendered copy with 'Add-VivaModuleFeaturePolicy -ModuleId PeopleSkills -FeatureId ShowAISkills -Name <policy name> -IsFeatureEnabled $false -GroupIds <groups>'. This preserves the documented operation while matching the row's group scope and the checklist's selected-group instruction; -Everyone instead applies tenant-wide. | Source: https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; Governance controls: row 1 / admin-path: The tenant-wide E3/E5 control is reached through Copilot > Settings > Data access > People Skills in Microsoft Copilot > Settings > Manage skill inferencing by AI. | Found: select Settings > Data access and then People Skills in Microsoft Copilot. On the Manage People Skills for your organization page, Select Settings Select Manage skill inferencing by AI Check the box to enable AI-powered inferencing for E3 and E5 licensed users | Fix: Complete controls[0].ui.path and its rendered copy as 'Copilot > Settings > Data access > People Skills in Microsoft Copilot > Settings > Manage skill inferencing by AI > E3 and E5 licensed users checkbox'. The cited page supports every printed step, but the route stops before the checkbox. | Source: https://learn.microsoft.com/copilot/manage/people-skills-manage-skills-library
- [supported, minor] controls[1].ui; Governance controls: row 2 / admin-path: The Skills AI Inferencing policy is reached through Settings > Viva > Settings > Feature access management > People Skills > Add policy. | Found: Navigate to Settings in the left rail of the Microsoft 365 admin center Select Viva Select Settings and then Select Feature access management Once you're in Feature access management, select People Skills Click on Add policy | Fix: Complete controls[1].ui.path and its rendered copy as 'Settings > Viva > Settings > Feature access management > People Skills > Add policy > Apps and services > People Skills > Feature > Skills AI Inferencing > Access setting'. The existing route reaches policy creation but stops before the feature and access choices. | Source: https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls
- [supported, minor] controls[2].ui; Governance controls: row 3 / admin-path: The Show AI-Inferred skills policy is reached through Settings > Viva > Settings > Feature access management > People Skills > Add policy. | Found: Click on Add policy Select People Skills in Apps and services Select the Feature you'd like to configure, for example People Skills user experiences Select your Access setting, for example Off | Fix: Complete controls[2].ui.path and its rendered copy as 'Settings > Viva > Settings > Feature access management > People Skills > Add policy > Apps and services > People Skills > Feature > Show AI-Inferred skills > Access setting'. The existing route reaches policy creation but stops before the feature and access choices. | Source: https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls
- [supported, minor] controls[3].ui; Governance controls: row 4 / admin-path: The People Skills user experiences policy is reached through Settings > Viva > Settings > Feature access management > People Skills > Add policy. | Found: Click on Add policy Select People Skills in Apps and services Select the Feature you'd like to configure, for example People Skills user experiences Select your Access setting, for example Off | Fix: Complete controls[3].ui.path and its rendered copy as 'Settings > Viva > Settings > Feature access management > People Skills > Add policy > Apps and services > People Skills > Feature > People Skills user experiences > Access setting'. The existing route reaches policy creation but stops before the feature and access choices. | Source: https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls
- [contradicted, minor] Governance guidance: Before rollout; Governance controls / consistency: The checklist instruction to mark sensitive skills AI-restricted has a corresponding controls-table row. | Found: Checklist: 'Mark confidential or sensitive skills as AI-restricted in the skills library.' The controls table covers E3/E5 enablement, Skills AI Inferencing, Show AI-inferred skills, People Skills user experiences and Viva Insights sharing, not AI-restricted skills. | Fix: Remove 'Mark confidential or sensitive skills as AI-restricted in the skills library.' from Governance guidance: Before rollout because this checklist control has no corresponding row. Retain the supported description of AI-restricted skills in Risk assessment.
-->
