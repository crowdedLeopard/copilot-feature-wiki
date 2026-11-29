---
title: "Copilot Search: find people by skill, and pick the right person from a carousel when names match"
slug: "m365-copilot-copilot-search-helps-you-discover-people"
roadmapId: 555240
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Copilot Search in the Microsoft Copilot app now returns people for broader queries such as a skill, and shows a people carousel when several people share a name, email or alias. Check what profile and skills data colleagues can now find."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "February CY2026"
previewDate: null
risk: "medium"
cost: "none"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Included with an eligible Microsoft Copilot licence: Microsoft's Copilot Search page says it is available to those users at no extra cost. Copilot Search is not included with Microsoft Copilot Chat. Nothing specific to people results is published."
audiences: ["m365-admin","service-owner","compliance","change-adoption"]
tags: ["copilot-search","m365-copilot","people-skills","user-profiles","viva-feature-access-management","privacy","licensing"]
sources:
  - title: "Microsoft 365 Roadmap 555240"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=555240"
    kind: "roadmap"
  - title: "Microsoft Copilot Search"
    url: "https://learn.microsoft.com/copilot/manage/copilot-search-overview"
    kind: "learn"
  - title: "Microsoft Copilot Search frequently asked questions"
    url: "https://learn.microsoft.com/copilot/manage/copilot-search-faq"
    kind: "learn"
  - title: "Microsoft Copilot Search admin experience"
    url: "https://learn.microsoft.com/copilot/manage/copilot-search-admin-experience"
    kind: "learn"
  - title: "Privacy, sharing, and access controls in People Skills"
    url: "https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls"
    kind: "learn"
  - title: "Overview of People Skills"
    url: "https://learn.microsoft.com/copilot/manage/people-skills-overview"
    kind: "learn"
  - title: "People and workplace intelligence in Microsoft Graph"
    url: "https://learn.microsoft.com/graph/social-intel-concept-overview"
    kind: "learn"
  - title: "Use people data connectors with Microsoft 365 Copilot"
    url: "https://learn.microsoft.com/graph/peopleconnectors"
    kind: "learn"
  - title: "Use the Microsoft Search API to search people"
    url: "https://learn.microsoft.com/graph/search-concept-person"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Which users get Copilot Search, and so its people results (Microsoft Copilot licence assignment) (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users get Copilot Search, and so its people results (Microsoft Copilot licence assignment) (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["m365-copilot-m365-copilot-search-supports-sharepoint-online-custom-properties-search","m365-copilot-people-skills-expanded-ai-inferencing-for-e3-e5-users","m365-copilot-copilot-people-connectors-introduces-people-data-ingestions-with-differentiat","viva-feature-access-management","licensing"]
controls:
  - governs: "Which users get Copilot Search, and so its people results (Microsoft Copilot licence assignment)"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Users without an eligible Microsoft Copilot licence see Microsoft Search instead of Copilot Search."
  - governs: "Tenant-wide switch for people results in Copilot Search"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting at the time of writing (November 2026)."
  - governs: "Whether users' skills are shared with Copilot and other Microsoft 365 experiences (Skills Profile Visibility)"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Feature access management > People Skills > Add policy > Feature > Access setting"
      docs: "https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId PeopleSkills -FeatureId SkillsProfileVisibility -Name SoftDisable -IsFeatureEnabled $true -IsUserControlEnabled $true -IsUserOptedInByDefault $false -Everyone"
      docs: "https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls"
    note: "Choose Skills Profile Visibility as the Feature. Default is on, users can opt out; soft disable only. Covers People Skills data, not SharePoint profile or connector skills."
  - governs: "Whether AI-inferred skills are shown to others and shared with Microsoft 365 experiences"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Viva > Settings > Feature access management > People Skills > Add policy > Feature > Access setting"
      docs: "https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls"
    api:
      kind: "powershell"
      call: "Add-VivaModuleFeaturePolicy -ModuleId PeopleSkills -FeatureId ShowAISkills -Name HardDisable -IsFeatureEnabled $false -Everyone"
      docs: "https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls"
    note: "Choose Show AI-Inferred skills as the Feature. Default is on, users can opt out; can be hard disabled. Changes can take up to 72 hours to propagate."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-10-27T23:05:02"
changes:
  - date: "2026-11-29"
    note: "New briefing: skill-based people discovery and a name disambiguation carousel in Copilot Search, with the People Skills visibility controls that govern skills sharing."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 8 of 56 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 56
  confirmed: 46
  unconfirmed: 2
  contradicted: 8
  attempts: 1
  hash: "f66167e42c43750026ab4d021d8cec8e"
---

## What's changing

Copilot Search can now return matching people for broader people queries, not only for an exact name. Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description.

The roadmap item describes two parts. **Discover**: a user can search for people with a skill such as "Project leadership" or "Artificial Intelligence" and explore potential contacts through the People data source. **Disambiguate**: when several people match an exact name, email or alias, Copilot Search shows a new carousel of those people on the main results page, alongside other results.

Copilot Search is the **Search** module of the Microsoft Copilot app. Microsoft's Copilot Search page says admins and users don't need to take any action to set it up, and Microsoft Learn documents no separate setting for people results, so the change reaches users who have Copilot Search without an administrator acting.

The roadmap item lists the change as **Launched** for general availability, with a target of February CY2026, on the Web platform, in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

People search by skill turns profile data into something colleagues actively browse. Microsoft's Graph documentation says Copilot uses the complete person data known in Microsoft 365 when searching for people, and that data is built from several sources: Microsoft Entra ID, SharePoint user profiles, People Skills, people data connectors and users' own edits. Inaccurate or AI-inferred skills will now steer who gets contacted, and people who never chose to advertise a skill may find it used to surface them.

If nobody acts, the feature is already live for Copilot-licensed users, and People Skills sharing stays at its default of on, with users able to opt out. Organisations with works councils or regional privacy commitments on skills data should decide now whether that default still fits.

## Risk assessment

**Data exposure**
- Skill-based discovery exposes skills data to anyone with Copilot Search. People Skills' **Skills profile visibility** control decides whether skills are shared with other Microsoft 365 experiences such as Copilot; it is on by default and cannot be hard disabled (row 3).
- AI-inferred skills are shown by default, so people may be found for skills they never confirmed. The **Show AI-inferred skills** control can hard disable sharing of them (row 4).
- Skills from other sources sit outside the People Skills controls: Microsoft documents that skills from people data connectors and SharePoint user profile skills still surface in people search and Copilot Chat.

**Security & identity**
- No change to sign-in: Microsoft says Copilot Search follows the same data protection, privacy standards and security configurations as Microsoft Copilot.

**Autonomy & actions**
- No change: the roadmap describes search results only. The feature takes no action on anyone's behalf.

**Change & support**
- Expect questions from users who find themselves listed under a skill, and requests to correct profile data. Properties brought in by people data connectors are read-only in Microsoft 365 and are corrected in the source system.

## Cost and licensing

- **Licence:** Copilot Search is available to users with an eligible Microsoft Copilot licence at no extra cost ([Microsoft Copilot Search](https://learn.microsoft.com/copilot/manage/copilot-search-overview)). Users without one see the classic Microsoft Search experience, and Copilot Search is not included with Microsoft Copilot Chat ([Copilot Search FAQ](https://learn.microsoft.com/copilot/manage/copilot-search-faq)).
- **Meter or cap:** the FAQ says there is no additional cost for Copilot Search itself; Microsoft publishes no meter for it.
- **Indirect costs:** admin time to review People Skills visibility settings and to answer users' questions about profile data.
- **Not yet published:** nothing specific to people results.

## Scope

- **Users:** those with an eligible Microsoft Copilot licence, in the Search module of the Microsoft Copilot app. Colleagues in the directory are the people who appear in results.
- **Platforms:** Web, as the roadmap item lists it.
- **Clouds:** Worldwide (Standard Multi-Tenant) is the only cloud the roadmap item lists.
- **Rollout:** listed as Launched, general availability, target February CY2026.
- **Prerequisites:** none beyond the Copilot licence; Microsoft says no setup is needed for Copilot Search. The quality of results depends on the profile and skills data the tenant holds.

## Governance guidance

### Before rollout
- Confirm which users hold a Microsoft Copilot licence (row 1), since they are the users who see people results in Copilot Search.
- Decide with privacy and HR leads whether skills should stay visible to Copilot by default, or move to opt-in through a Skills Profile Visibility policy (row 3).
- Decide whether AI-inferred skills should be shared at all, and hard disable Show AI-inferred skills where regulations or works council agreements require it (row 4).

### At rollout
- Create the Feature access management policies before announcing the feature, allowing up to 72 hours for changes to reach all experiences.
- Tell users that colleagues can now find them by skill in Copilot Search, and how to change skills sharing in their profile settings.

### After rollout
- Test skill searches, such as a niche internal skill, from a licensed account, and check whose profiles appear.
- Route profile correction requests to the system that owns the data, including any HR system connected through a people data connector.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users get Copilot Search, and so its people results (Microsoft Copilot licence assignment)</strong><br><small>User</small><br><small class="controls__note">Users without an eligible Microsoft Copilot licence see Microsoft Search instead of Copilot Search.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch for people results in Copilot Search</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such setting at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users' skills are shared with Copilot and other Microsoft 365 experiences (Skills Profile Visibility)</strong><br><small>User</small><br><small class="controls__note">Choose Skills Profile Visibility as the Feature. Default is on, users can opt out; soft disable only. Covers People Skills data, not SharePoint profile or connector skills.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Feature access management › People Skills › Add policy › Feature › Access setting <a href="https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId PeopleSkills -FeatureId SkillsProfileVisibility -Name SoftDisable -IsFeatureEnabled $true -IsUserControlEnabled $true -IsUserOptedInByDefault $false -Everyone</code> <a href="https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether AI-inferred skills are shown to others and shared with Microsoft 365 experiences</strong><br><small>User</small><br><small class="controls__note">Choose Show AI-Inferred skills as the Feature. Default is on, users can opt out; can be hard disabled. Changes can take up to 72 hours to propagate.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Viva › Settings › Feature access management › People Skills › Add policy › Feature › Access setting <a href="https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-VivaModuleFeaturePolicy -ModuleId PeopleSkills -FeatureId ShowAISkills -Name HardDisable -IsFeatureEnabled $false -Everyone</code> <a href="https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- Microsoft Learn documents no admin setting or API that turns people results in Copilot Search off on their own at the time of writing (November 2026). The Copilot Search admin experience covers bookmarks, acronyms, results and filters, usage metrics and connectors.
- The People Skills controls are configured through Feature access management and can be scoped to the tenant, groups or individual users. When more than one policy applies to a user, the most restrictive takes effect. Microsoft describes them as controlling sharing with Microsoft 365 experiences "such as Copilot"; it does not name Copilot Search's people results, and Microsoft documents that skills from people data connectors and SharePoint user profiles still surface in people search.
- Skills Profile Visibility can only be soft disabled: a user can always opt back in from their own skills settings.

## Open questions

- Which skills sources does Copilot Search match on when a user searches for a skill: People Skills, SharePoint user profile skills, people data connectors, or all of them? Watch the [Copilot Search page](https://learn.microsoft.com/copilot/manage/copilot-search-overview).
- Do people results in Copilot Search leave out people hidden from address lists, as Microsoft documents for the Microsoft Search API?
- Does a Skills Profile Visibility policy remove a user's skills from Copilot Search people results, or only from the profile card and other experiences?
- Will Microsoft add an admin setting for people results in Copilot Search? Watch Message center and the Copilot Search admin experience page.

<!-- rationale
risk: Medium. Searching by skill makes profile and skills data, which can include AI-inferred skills, easier to find across the organisation; People Skills visibility controls exist but are on by default and their reach into Copilot Search is not spelled out.
cost: None. Microsoft says Copilot Search is available to users with an eligible Microsoft Copilot licence at no extra cost; the only cost is admin time to review skills visibility.
impact: Medium. Users with a Microsoft Copilot licence see new people results in Copilot Search, and anyone in the directory can appear in them.
-->

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[2].ui; Governance controls: Skills Profile Visibility row / admin-path: Skills Profile Visibility is configured at Settings > Viva > Settings > Feature access management > People Skills > Add policy > Feature > Access setting. | Found: Select People Skills in Apps and services ... Select the Feature* you'd like to configure ... Select your Access setting* | Fix: Replace controls[2].ui.path with 'Settings > Viva > Settings > Feature access management > People Skills > Add policy > Apps and services > People Skills > Feature > Access setting'. Retain the note to choose Skills Profile Visibility. The cited page requires selecting People Skills in Apps and services before Feature. | Source: https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls
- [contradicted, blocker] controls[3].ui; Governance controls: Show AI-Inferred skills row / admin-path: Show AI-Inferred skills is configured at Settings > Viva > Settings > Feature access management > People Skills > Add policy > Feature > Access setting. | Found: Select People Skills in Apps and services ... Select the Feature* you'd like to configure ... Select your Access setting* | Fix: Replace controls[3].ui.path with 'Settings > Viva > Settings > Feature access management > People Skills > Add policy > Apps and services > People Skills > Feature > Access setting'. Retain the note to choose Show AI-Inferred skills. See https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls. | Source: https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls
- [contradicted, blocker] Governance controls: second bullet / behaviour: When more than one policy applies to a user, the most restrictive takes effect. | Found: if a user is included in both a group-level and an organization-wide policy, the group-level policy takes priority. | Fix: Replace the policy-precedence sentence with 'Specific people or group policies take precedence over tenant-wide policies; when applicable policy modes conflict, hard disable takes precedence over soft disable, soft enable and hard enable.' See the Policy precedence section at https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls. | Source: https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls
- [contradicted, blocker] Scope: Users; rationale: impact / availability: Anyone in the directory can appear in Copilot Search people results. | Found: providing a personalized view of all Microsoft Entra ID users you're allowed to look up | Fix: Replace 'anyone in the directory can appear in them' with 'Microsoft Entra ID users the searcher is allowed to look up can appear in them'. In Scope, replace the directory sentence with 'Copilot Search provides a personalised view of Microsoft Entra ID users the searcher is allowed to look up.' Cite https://learn.microsoft.com/graph/social-intel-concept-overview. | Source: https://learn.microsoft.com/graph/social-intel-concept-overview
- [contradicted, blocker] Risk assessment: Data exposure, first bullet / applicability: Skill-based discovery exposes skills data to anyone with Copilot Search. | Found: Copilot only returns information that the user already has access to-respecting existing permissions and security boundaries. | Fix: Replace the first sentence with 'Skill-based discovery makes accessible skills data easier to find; Copilot Search respects existing permissions and security boundaries.' Cite https://learn.microsoft.com/copilot/manage/copilot-search-faq. | Source: https://learn.microsoft.com/copilot/manage/copilot-search-faq
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The feature takes no action on anyone's behalf. | Found: Searched: Copilot Search discover people skills carousel disambiguate People data source; 555240 Copilot. Read roadmap description and Search overview/FAQ; they describe search and transitions to Chat but do not state this categorical no-action guarantee. | Fix: Replace the bullet with 'The roadmap description covers discovering and disambiguating people in search results; it does not describe autonomous actions.'
- [contradicted, blocker] Scope: Prerequisites / licensing: There are no prerequisites beyond a Copilot licence. | Found: Users with Entra accounts (work or school) can use the app. | Fix: Replace 'none beyond the Copilot licence; Microsoft says no setup is needed for Copilot Search' with 'Users need an eligible Microsoft Copilot licence and an Entra work or school account; Microsoft says admins and users need take no action to set up Copilot Search.' Cite https://learn.microsoft.com/copilot/manage/copilot-search-overview. | Source: https://learn.microsoft.com/copilot/manage/copilot-search-overview
- [contradicted, blocker] Open questions: first bullet / absence: Microsoft has not documented which skills sources Copilot Search matches on. | Found: enabling Copilot Search to look up users based on all information in the people representation. | Fix: Remove the first Open questions bullet. The cited https://learn.microsoft.com/graph/social-intel-concept-overview states that Copilot Search uses all information in the people representation and lists its data sources, including People Skills, SharePoint and people connectors. | Source: https://learn.microsoft.com/graph/social-intel-concept-overview
- [contradicted, blocker] Open questions: third bullet; Governance controls: second bullet; rationale: risk / absence: Microsoft has not confirmed that Skills Profile Visibility governs People Skills sharing with Copilot Search. | Found: Skills Profile Visibility ... Controls whether any of a user's skills (AI-inferred, Confirmed, or Imported) are shown on the user's Microsoft 365 Profile Card or shared with other Microsoft 365 applications. | Fix: Remove the third Open questions bullet. Replace the applicability caveat in Governance controls and the risk rationale with 'Skills Profile Visibility controls sharing People Skills data with other Microsoft 365 applications, including Copilot.' The control's documented reach covers the Search module of that app. Cite https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls. | Source: https://learn.microsoft.com/copilot/manage/people-skills-sharing-inferencing-controls
- [unsupported, blocker] controls[2].note; Risk assessment: Data exposure, third bullet / applicability: People Skills controls do not govern SharePoint profile skills or people-connector skills. | Found: Searched: People Skills controls connector skills visibility. Opened sharing-inferencing-controls, People Skills overview and peopleconnectors. They say legacy and connector skills still surface when People Skills is deployed, not how those skills behave when visibility policies are disabled. | Fix: Remove 'not SharePoint profile or connector skills' from controls[2].note. Replace 'Skills from other sources sit outside the People Skills controls' with 'When People Skills is deployed, Microsoft documents that connector skills and SharePoint user profile skills still surface in people search and Copilot Chat.' Cite https://learn.microsoft.com/graph/peopleconnectors and https://learn.microsoft.com/copilot/manage/people-skills-overview; do not infer a policy exemption from continued availability.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: first paragraph / absence: Microsoft Learn does not yet describe this specific carousel and skill-query enhancement. | Found: Searched: 555240 Copilot; Copilot Search discover people skills carousel disambiguate People data source; Copilot Search skills carousel. Opened Search overview, FAQ and Graph social-intel-concept-overview; no item-specific carousel description found. | Fix: Replace 'Microsoft Learn does not describe this feature yet' with 'Microsoft Learn describes Copilot Search people-data sources, but the carousel and skill-query enhancement described here are reported from the roadmap item.'
-->
