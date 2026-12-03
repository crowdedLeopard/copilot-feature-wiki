---
title: "People Skills: choose the order of confirmed skills and open skill editing from the profile card"
slug: "m365-people-skills-profile-editing-improvements"
roadmapId: 526787
topic: "modern-work"
products: ["Microsoft 365"]
summary: "People Skills users will be able to set the order their confirmed skills appear in on their Microsoft 365 profile card, and open skill editing from a new link on the card. No admin setting for them is documented; existing visibility controls apply."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac","Web"]
targetDate: "December CY2025"
previewDate: null
risk: "low"
cost: "none"
impact: "low"
defaultState: "on"
action: "none"
licensing:
  model: "included"
  notes: "People Skills comes with Microsoft Copilot or Viva licences and the People Skills - Foundation service plan, per the People Skills overview. Nothing specific to skill ordering or the editing link is published."
audiences: ["m365-admin","change-adoption"]
tags: ["people-skills","user-profiles","viva-feature-access-management","privacy"]
sources:
  - title: "Overview of People Skills"
    url: "https://learn.microsoft.com/copilot/manage/people-skills-overview"
    kind: "learn"
  - title: "Privacy, sharing, and access controls in People Skills"
    url: "https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls"
    kind: "learn"
  - title: "Microsoft 365: People Skills profile editing improvements"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=526787"
    kind: "roadmap"
videos: []
related: ["user-profiles","viva-feature-access-management","m365-copilot-people-skills-removal-and-deletion-admin-control","m365-copilot-people-skills-expanded-ai-inferencing-for-e3-e5-users"]
controls:
  - governs: "Whether People Skills experiences, including the profile card Skills section, are on for users"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Feature access management > People Skills > Add policy > Feature > Access setting"
      docs: "https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId PeopleSkills -FeatureId SkillsUserExperienceControl -Name <policy name> -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls"
    note: "Choose People Skills user experiences as the Feature. Scope to the tenant, groups or users. Turning it off permanently deletes the users' skills data."
  - governs: "Whether a user's skills are shown to colleagues on the profile card and shared with other Microsoft 365 apps"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Feature access management > People Skills > Add policy > Feature > Access setting"
      docs: "https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId PeopleSkills -FeatureId SkillsProfileVisibility -Name <policy name> -IsFeatureEnabled $true -IsUserControlEnabled $true -IsUserOptedInByDefault $false -Everyone"
      docs: "https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls"
    note: "Choose Skills Profile Visibility as the Feature. Default is on, users can opt out; no hard disable. Soft modes need Exchange PowerShell version 3.8.0."
  - governs: "Admin switch for skill ordering and the profile card editing link"
    scope: "tenant"
    ui: null
    api: null
    note: "Feature access management lists no People Skills feature for ordering or the editing link at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-03"
roadmapModified: "2025-11-07T00:30:39"
changes:
  - date: "2026-12-03"
    note: "New briefing: People Skills skill ordering and profile card editing link, with the existing People Skills access and visibility controls."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 47 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-03"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 47
  confirmed: 41
  unconfirmed: 1
  contradicted: 5
  attempts: 1
  hash: "9985046b236bc57a09aafe6ec7e10adc"
---

## What's changing

People Skills will let each user choose the order in which their confirmed skills are shown to others on their Microsoft 365 profile card, and the Skills part of the profile card gains a link straight to skill profile editing. The roadmap item describes these as two updates that give users "more control over how others see your skills profile" and quicker access to skill profile management.

Microsoft Learn does not describe these two updates yet, so what follows about their behaviour is the roadmap's description. The roadmap does not say whether a user's chosen order also applies where People Skills data is shown outside the profile card, such as Microsoft Copilot or Org Explorer, or what order is shown before a user sets one.

The roadmap item is **In development**, with a General Availability target of **December CY2025** on Desktop, Mac and Web, in the Worldwide (Standard Multi-Tenant) cloud. Its description says rollout was to begin in November and to reach all People Skills customers by December. That target has passed, but the record still shows In development and was last modified in November 2025, so check your own tenant to see whether the updates have arrived.

## Why it matters

This is a change to the user's own profile experience, not to what People Skills collects or who can see it. Skills that a user confirms are already shown to colleagues on the profile card when Skills Profile Visibility is left at its default (on, users can opt out), so ordering changes presentation, not exposure. The roadmap says the updates become available to all People Skills customers, and no admin setting specific to them is documented, so expect them to appear for users without anyone acting.

The practical effect is on support and adoption: a shorter route to the skills editor should mean fewer questions about where to edit skills, and organisations promoting skills profiles can point users to the new link and the ordering option.

## Risk assessment

**Data exposure**
- No new data: users order skills they have already confirmed. Whether those skills are shown to colleagues is still decided by the Skills Profile Visibility control and its child controls in Feature access management.

**Security & identity**
- No change: the roadmap describes no new permission, sign-in or identity behaviour.

**Autonomy & actions**
- No change: the roadmap describes ordering as something each user controls for the skills they have confirmed.

**Change & support**
- Users will see a new link and ordering option on the profile card's Skills section without notice from IT. Because the roadmap does not say whether the order carries into Copilot or other People Skills surfaces, avoid promising users that it does.

## Cost and licensing

The [People Skills overview](https://learn.microsoft.com/copilot/manage/people-skills-overview) states that People Skills comes with Microsoft Copilot or Viva licences and does not need a separate licence. Its licence table lists "Skills on M365 profile card" and "Skills editor in M365 profile editor" for the Base SKU (Microsoft 365 E3/E5), Microsoft Copilot, Viva Suite, Viva Insights and Viva Learning. The same page says the People Skills - Foundation service plan, for Microsoft 365 commercial customers without a Microsoft Copilot licence (excluding education and government), lets users build a skills profile in the Microsoft 365 profile editor.

These updates extend the profile card and profile editor, so they fall under those rows. Microsoft has not published licensing specific to skill ordering or the editing link. The overview documents no meter for People Skills. Expect the indirect cost to be a short note to users.

## Scope

- **Who:** users who have People Skills. The roadmap says the updates are expected to reach all People Skills customers.
- **Where it shows:** the People Skills overview says skills appear on the profile card in the new Outlook desktop for Windows, Outlook Web App, Microsoft Copilot, Office.com, SharePoint, People Companion and Teams.
- **Cloud:** the roadmap lists Worldwide (Standard Multi-Tenant). The People Skills overview says People Skills is available in the Microsoft 365 commercial public cloud, excluding EDU.
- **Platforms:** Desktop, Mac and Web, per the roadmap.
- **Users switched off:** users for whom an admin has turned off the People Skills user experiences control see no Skills experience on their own profile card, per the People Skills controls page, so they would not see these updates.

## Governance guidance

### Before rollout
- Check which People Skills policies already exist under Feature access management in the Microsoft 365 admin center, so you know which users will see the new ordering option and link.
- Confirm that Skills Profile Visibility is set as your organisation intends, since it decides whether the reordered skills are seen by colleagues at all.

### At rollout
- Tell users, through your usual adoption channel, that they can now choose the order of their confirmed skills and open skill editing from the Skills section of their profile card.
- Brief the service desk that the new link and ordering option come from People Skills and need no admin action.

### After rollout
- Check on a test account whether a chosen order also appears in Microsoft Copilot or Org Explorer before telling users it does.
- Watch the Microsoft 365 roadmap item for a status change from In development.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether People Skills experiences, including the profile card Skills section, are on for users</strong><br><small>User</small><br><small class="controls__note">Choose People Skills user experiences as the Feature. Scope to the tenant, groups or users. Turning it off permanently deletes the users' skills data.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Feature access management › People Skills › Add policy › Feature › Access setting <a href="https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId PeopleSkills -FeatureId SkillsUserExperienceControl -Name &lt;policy name&gt; -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether a user's skills are shown to colleagues on the profile card and shared with other Microsoft 365 apps</strong><br><small>User</small><br><small class="controls__note">Choose Skills Profile Visibility as the Feature. Default is on, users can opt out; no hard disable. Soft modes need Exchange PowerShell version 3.8.0.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Feature access management › People Skills › Add policy › Feature › Access setting <a href="https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId PeopleSkills -FeatureId SkillsProfileVisibility -Name &lt;policy name&gt; -IsFeatureEnabled $true -IsUserControlEnabled $true -IsUserOptedInByDefault $false -Everyone</code> <a href="https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Admin switch for skill ordering and the profile card editing link</strong><br><small>Tenant</small><br><small class="controls__note">Feature access management lists no People Skills feature for ordering or the editing link at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

No admin setting specific to skill ordering or the editing link is documented. The People Skills controls page lists five People Skills features in Feature access management (People Skills user experiences, Skills AI Inferencing, Skills Profile Visibility, Show AI-Inferred skills and Show Imported Skills), none of them about ordering.

- **People Skills user experiences** is the parent of every other People Skills control. Turning it off for a user permanently deletes that user's confirmed, AI-inferred and imported skills, and the page says lost skills data isn't restored if the user is re-enabled. Do not use it simply to hide these updates.
- **Skills Profile Visibility** cannot be hard disabled: a user can always opt in to sharing their skills profile from their personal skills settings.
- Changes in Feature access management take up to 24 hours to complete, and up to 72 hours to reach every experience. A policy assigned to specific users or groups can include up to 20 users or groups. Where policies conflict, the most restrictive applies.

## Open questions

- Does a user's chosen skill order also apply in Microsoft Copilot, Org Explorer and People Companion, or only on the profile card? Watch the People Skills overview on Microsoft Learn.
- What order are confirmed skills shown in before a user sets one, and does the order change when a user confirms a new skill?
- Has the rollout that the roadmap targeted for December CY2025 completed, given the record still shows In development? Watch the roadmap item and Message center.
- Will Microsoft add a Feature access management feature for skill ordering, or is it governed only through the existing People Skills controls?

<!-- rationale
risk: Low. Users rearrange skills they have already confirmed and chosen to show; who can see skills is still decided by the existing People Skills visibility controls in Feature access management.
cost: None. Microsoft's People Skills overview says People Skills comes with Microsoft Copilot or Viva licences and needs no separate licence, and lists skills on the profile card and in the profile editor for Microsoft 365 E3 and E5.
impact: Low. People who use People Skills see a new ordering option and a link on the Skills part of their profile card; nothing changes for colleagues unless a user reorders their skills.
-->

<!-- verifier-findings (2026-12-03, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters; Risk assessment: Data exposure / behaviour: The updates make no change to the data People Skills collects. | Found: Searched: "People Skills" "ordering" "data" permissions visibility; People Skills confirmed skills reorder profile card editing improvements licensing price meter. Opened overview and sharing/inferencing controls; neither states the updates leave collection unchanged. | Fix: Replace 'This is a change to the user's own profile experience, not to what People Skills collects or who can see it' with 'The roadmap describes a presentation and editing change to the user profile experience.' Replace 'No new data: users order skills they have already confirmed' with 'The roadmap describes ordering skills that users have already confirmed.'
- [contradicted, blocker] controls[0].ui; Governance controls: first table row / admin-path: The user-experiences control is reached through Settings > Viva > Settings > Feature access management > People Skills > Add policy > Feature > Access setting. | Found: 2. Select People Skills in Apps and services 3. Select the Feature* you'd like to configure, for example People Skills user experiences 4. Select your Access setting*, for example Off | Fix: Replace controls[0].ui.path and its rendered counterpart with 'Settings > Viva > Settings > Feature access management > People Skills > Add policy > Apps and services > People Skills > Feature > People Skills user experiences > Access setting', as documented at https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls. | Source: https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls
- [contradicted, blocker] controls[1].ui; Governance controls: second table row / admin-path: Skills Profile Visibility is reached through Settings > Viva > Settings > Feature access management > People Skills > Add policy > Feature > Access setting. | Found: 2. Select People Skills in Apps and services 3. Select the Feature* you'd like to configure, for example People Skills user experiences 4. Select your Access setting*, for example Off | Fix: Replace controls[1].ui.path and its rendered counterpart with 'Settings > Viva > Settings > Feature access management > People Skills > Add policy > Apps and services > People Skills > Feature > Skills Profile Visibility > Access setting', as documented at https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls. | Source: https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls
- [contradicted, blocker] controls[1].governs; Governance controls: second table row / applicability: Skills Profile Visibility controls whether skills are shared with other Microsoft 365 apps, without an exception. | Found: This control doesn't impact whether Skills data is shared with Viva Learning - Skills data continues to be shared with Viva Learning if your tenant has a Viva Learning license regardless of this control. | Fix: Append to controls[1].note and the rendered row: 'This control does not affect sharing with Viva Learning: skills data continues to be shared with Viva Learning if the tenant has a Viva Learning licence, regardless of this control.' Source: https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls. | Source: https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls
- [contradicted, blocker] Governance controls: final sentence / behaviour: When policies conflict, the most restrictive policy applies without a scope qualification. | Found: Policies are evaluated in this order: 1. Specific people or group policies 2. Tenant-wide (organization-wide) policies Example: This means that if a user is included in both a group-level and an organization-wide policy, the group-level policy takes priority. | Fix: Replace the final sentence with 'User or group policies take precedence over tenant-wide policies; within the same scope level, the most restrictive policy mode applies.' The qualification is documented at https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls and explicitly confirmed at https://learn.microsoft.com/viva/feature-access-management. | Source: https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].note / command: Soft enable and soft disable require Exchange PowerShell version 3.8.0. | Found: Soft Enable and Soft Disable require Exchange PowerShell version 3.8.0 | Fix: Keep the requirement from the cited People Skills page, but append: 'The cmdlet reference separately marks -IsUserOptedInByDefault as available in module version 3.8.0-Preview2 or later.' Cite https://learn.microsoft.com/powershell/module/exchangepowershell/add-vivamodulefeaturepolicy. | Source: https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls
- [contradicted, minor] front matter: action; Governance guidance: At rollout / consistency: The action rating is none despite an automatically arriving user-experience change for which the briefing recommends communication. | Found: action: "none" Tell users, through your usual adoption channel, that they can now choose the order of their confirmed skills and open skill editing from the Skills section of their profile card. | Fix: Set action to 'prepare': the standard assigns prepare to an automatically arriving low-risk change needing user communication, while none means nothing to configure or decide.
-->
