---
title: "Viva Engage: community experts and verified answers in the Engage mobile apps and Engage in Teams"
slug: "microsoft-viva-experts-and-verified-answers-in-communities-in-engage-and-teams-for-ios-and"
roadmapId: 537270
topic: "modern-work"
products: ["Microsoft Teams","Microsoft Viva"]
summary: "Community experts get a label and can endorse answers, and experts and community admins can mark answers as verified, in Engage on Android and Engage in Teams on iOS and Android. No tenant setting is documented; brief community admins."
status: "launched"
releasePhase: ["Current Channel"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","iOS"]
targetDate: "April CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "For Viva Engage Core, if licensing enforcement is enabled, each user needs a Microsoft 365 licence and a Viva Engage Core Service Plan; without enforcement, users can still access the Core experience. Microsoft has not published an entitlement specific to community experts and verified answers."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["viva-engage","teams","mobile","android","ios"]
sources:
  - title: "Microsoft 365 Roadmap 537270"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=537270"
    kind: "roadmap"
  - title: "Set up Answers in Viva"
    url: "https://learn.microsoft.com/viva/engage/eac-answers-overview-set-up"
    kind: "learn"
  - title: "Set up and manage Community Agents in Viva Engage"
    url: "https://learn.microsoft.com/viva/engage/community-agent"
    kind: "learn"
  - title: "Manage administrator roles in Viva Engage"
    url: "https://learn.microsoft.com/viva/engage/eac-key-admin-roles-permissions"
    kind: "learn"
  - title: "Private content mode"
    url: "https://learn.microsoft.com/viva/engage/manage-security-and-compliance/monitor-private-content"
    kind: "learn"
  - title: "Control access to features in Microsoft 365"
    url: "https://learn.microsoft.com/viva/feature-access-management"
    kind: "learn"
  - title: "Microsoft Viva Engage Features service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-viva-engage-features"
    kind: "learn"
  - title: "Viva Engage service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/viva-engage-service-description/viva-engage-service-description"
    kind: "learn"
  - title: "Viva Engage setup requirements"
    url: "https://learn.microsoft.com/viva/engage/setup"
    kind: "learn"
  - title: "Use the Microsoft Graph API to work with Viva Engage"
    url: "https://learn.microsoft.com/graph/api/resources/engagement-api-overview?view=graph-rest-1.0"
    kind: "learn"
  - title: "Add owners"
    url: "https://learn.microsoft.com/graph/api/group-post-owners?view=graph-rest-1.0"
    kind: "learn"
  - title: "Whether the Viva Engage app is allowed or blocked in Teams (Teams admin center)"
    url: "https://learn.microsoft.com/microsoftteams/manage-apps"
    kind: "learn"
  - title: "Whether the Viva Engage app is allowed or blocked in Teams (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    kind: "learn"
videos: []
related: ["m365-copilot-viva-engage-community-agent","content-moderation","microsoft-viva-campaigns-hub-in-engage-and-engage-in-teams-mobile"]
controls:
  - governs: "Network-wide switch for community experts and verified answers"
    scope: "tenant"
    ui: null
    api: null
    note: "VFAM lists AI Summarization as its only Viva Engage feature."
  - governs: "Which community members hold community admin and can mark verified answers"
    scope: "group"
    ui:
      surface: "Viva Engage (community page)"
      path: "Settings > Manage Members and Admins > user > Make Admin"
      docs: "https://learn.microsoft.com/viva/engage/eac-key-admin-roles-permissions"
    api:
      kind: "graph"
      call: "POST /v1.0/groups/{groupId}/owners/$ref"
      docs: "https://learn.microsoft.com/graph/api/group-post-owners?view=graph-rest-1.0"
    note: "Community admins can assign up to 100 others. For native-mode networks, add an owner to the associated Microsoft 365 group; the request body identifies the user with @odata.id."
  - governs: "Whether Community Agent limits community conversations to best answers, verified answers and admin and expert content"
    scope: "group"
    ui:
      surface: "Viva Engage (community page)"
      path: "More items (...) > Settings > Agent settings > Knowledge > Only use expert and verified content"
      docs: "https://learn.microsoft.com/viva/engage/community-agent"
    api: null
    note: "Community Agent is in public preview. The setting is off by default. Applies only where a community admin has added Community Agent."
  - governs: "Whether Answers in Viva is enabled for the organisation"
    scope: "tenant"
    ui:
      surface: "Viva Engage admin center"
      path: "Feature management > Answers > Enable Answers"
      docs: "https://learn.microsoft.com/viva/engage/eac-answers-overview-set-up"
    api: null
    note: "Needs a Microsoft 365 Global admin. Microsoft does not say whether it covers expert labels or verified answers in communities."
  - governs: "Whether the Viva Engage app is allowed or blocked in Teams"
    scope: "app"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > app > Allow or Block"
      docs: "https://learn.microsoft.com/microsoftteams/manage-apps"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app-id> -IsBlocked <Boolean>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "Acts on the whole Viva Engage app in Teams, not on this feature alone."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-04-10T21:45:06"
changes:
  - date: "2026-12-07"
    note: "New briefing: community experts and verified answers in Engage on Android and Engage in Teams on iOS and Android, with the community-level controls that decide who sets the labels."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 57 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-07"
    note: "Corrected: added the Graph call that assigns community admins, narrowed the Community Agent filter to community conversations, removed claims about who appoints experts, and added Viva Engage Core licensing."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 70 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 63 statements not yet confirmed"
  - date: "2026-12-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 64 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-28"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 64
  confirmed: 64
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "ae91532fadf2af730c94f5786ea09b6f"
---

## What's changing

The roadmap item states that Microsoft is introducing the Community Expert in the Engage app for Android and in the Engage app in Teams for iOS and Android. Experts can endorse accurate and credible answers and are shown with a special label next to their name. Experts and community admins can also mark an answer to a question as a verified answer, which receives its own label.

Microsoft Learn does not describe this feature on its own page yet, so what follows about its behaviour is the roadmap's description. Learn does show the same building blocks elsewhere in Viva Engage: the private content mode page lists "Assign/remove community experts" and "Manage user requests to be a community expert" among a community's settings, and the Community Agent page (public preview) says answers it posts after review carry a **Verified Answer** label.

Microsoft has not stated whether the feature is on when it arrives or needs anyone to enable it. The roadmap lists the item as Launched, with a target of April CY2026, for the Worldwide (Standard Multi-Tenant) cloud on Android and iOS in the Current Channel.

## Why it matters

A verified label tells every reader of a community that an answer is correct, and an expert label tells them whose word to trust. The roadmap names experts and community admins as the people who can mark verified answers, but does not specify who appoints experts, so the quality of the labels depends on who holds those roles in each community. That matters more where Community Agent is in use: its page says the agent uses its own earlier answers only once a community admin or expert has marked them verified, and an optional setting limits it to best answers, verified answers and content from admins and experts.

Microsoft has not stated what happens on arrival. No source says existing questions, best answers or community roles change, so the practical step is to tell community admins in heavily used Q&A communities that the labels exist and agree who should be an expert before they start marking answers.

## Risk assessment

**Data exposure**
- No change described: the roadmap adds labels and an endorsement step to answers already posted in a community, and names no new data source.

**Security & identity**
- The roadmap names experts and community admins as the people who can mark verified answers, but does not specify who appoints experts. A community admin role held by the wrong person lets them label inaccurate guidance as verified for every member. The community's Manage Members and Admins setting governs who holds that role (controls table).

**Autonomy & actions**
- Where Community Agent (public preview) runs in a community, verified answers and expert content feed what it posts: answers it wrote are reused only once an admin or expert has marked them verified, and **Only use expert and verified content** restricts it further. Its page says this setting is off by default.

**Change & support**
- Members on Android and on Teams for iOS and Android see new labels; the roadmap does not list the standalone Engage app on iOS. Expect questions about who can become an expert and why a label appears on one answer and not another.

## Cost and licensing

For Viva Engage Core, the **Viva Engage setup requirements** page says that if licensing enforcement is enabled, each user needs a Microsoft 365 licence and a Viva Engage Core Service Plan; without enforcement, users can still access the Core experience. Microsoft has not published an entitlement specific to community experts and verified answers.

The Learn page **Set up Answers in Viva** says the Viva Engage Knowledge service plan is part of the Microsoft Viva Suite, Viva Employee Communications and Viva Employee Communities licences, and that users without it can still ask, view, vote on and respond to questions in communities they belong to. The separately cited **Microsoft Viva Engage Features service description** instead lists Answers in Viva as licensed through Viva Topics or Viva Suite; these pages give different licensing descriptions. The **Viva Engage service description** lists marking a best answer as available in its Small Business, Enterprise and Education columns. Neither the Answers page nor the service descriptions name experts or verified answers.

No meter is documented for this feature at the time of writing (December 2026). The indirect cost is community admin time to agree who should be an expert and when an answer should be marked verified.

## Scope

- **Platforms:** the Engage app for Android and the Engage app in Teams for iOS and Android, as the roadmap describes it; the record lists Android and iOS.
- **Cloud:** Worldwide (Standard Multi-Tenant), the only cloud the record lists.
- **Release phase:** Current Channel.
- **Who acts:** experts endorse answers; experts and community admins mark verified answers (roadmap). Community admins are assigned on the community page, and the person who creates a community becomes its admin automatically.
- **Prerequisites specific to this mobile change:** Not yet published.

## Governance guidance

### Before rollout
- Identify the communities where members rely on Q&A, and confirm who holds community admin in each (community > Settings > Manage Members and Admins).
- Agree with those community admins who should be marked as experts and what makes an answer verified.
- Check whether Community Agent runs in those communities, and decide with its admins whether to turn on **Only use expert and verified content**.

### At rollout
- Brief community admins that expert and verified labels appear for members on Android and on Teams for iOS and Android.
- Tell help desk staff that the roadmap names experts and community admins as the people who can mark verified answers.

### After rollout
- Review a sample of verified answers in the busiest communities with their admins, and remove community admin from anyone who no longer needs it.
- Revisit the Community Agent setting when its generally available network-wide setting arrives.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Network-wide switch for community experts and verified answers</strong><br><small>Tenant</small><br><small class="controls__note">VFAM lists AI Summarization as its only Viva Engage feature.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which community members hold community admin and can mark verified answers</strong><br><small>Group</small><br><small class="controls__note">Community admins can assign up to 100 others. For native-mode networks, add an owner to the associated Microsoft 365 group; the request body identifies the user with @odata.id.</small></td><td data-label="Admin UI"><strong>Viva Engage (community page)</strong><br>Settings › Manage Members and Admins › user › Make Admin <a href="https://learn.microsoft.com/viva/engage/eac-key-admin-roles-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/groups/{groupId}/owners/$ref</code> <a href="https://learn.microsoft.com/graph/api/group-post-owners?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Community Agent limits community conversations to best answers, verified answers and admin and expert content</strong><br><small>Group</small><br><small class="controls__note">Community Agent is in public preview. The setting is off by default. Applies only where a community admin has added Community Agent.</small></td><td data-label="Admin UI"><strong>Viva Engage (community page)</strong><br>More items (...) › Settings › Agent settings › Knowledge › Only use expert and verified content <a href="https://learn.microsoft.com/viva/engage/community-agent" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Answers in Viva is enabled for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Needs a Microsoft 365 Global admin. Microsoft does not say whether it covers expert labels or verified answers in communities.</small></td><td data-label="Admin UI"><strong>Viva Engage admin center</strong><br>Feature management › Answers › Enable Answers <a href="https://learn.microsoft.com/viva/engage/eac-answers-overview-set-up" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether the Viva Engage app is allowed or blocked in Teams</strong><br><small>App</small><br><small class="controls__note">Acts on the whole Viva Engage app in Teams, not on this feature alone.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Allow or Block <a href="https://learn.microsoft.com/microsoftteams/manage-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app-id&gt; -IsBlocked &lt;Boolean&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant-wide setting for community experts or verified answers at the time of writing (December 2026). Viva Feature Access Management (VFAM) lists AI Summarization as its only Viva Engage feature, so access policies do not reach this feature.

The **Enable Answers** toggle turns Answers in Viva on or off for the organisation and needs a Microsoft 365 Global admin; Microsoft does not say whether turning it off removes expert labels or verified answers in communities. Blocking the Viva Engage app in Teams acts on the whole app, not on this feature alone.

The roadmap names experts and community admins as the people who can mark verified answers. Engage admins can assign community admins, community admins can assign up to 100 others, and network or verified admins can stop users creating communities. See the [Community Agent briefing](/features/m365-copilot-viva-engage-community-agent/) for how verified answers feed that agent.

## Open questions

- Which Viva Engage plan or service plan is needed to be marked as an expert or to mark a verified answer? Watch the Set up Answers in Viva page.
- Is the feature on for every community when it arrives, or does a network or community admin turn it on? Watch Message center.
- Can any community member request to become an expert, and who approves the request?
- Are expert assignments and verified-answer marks recorded in the Microsoft Purview audit log?
- Will the standalone Engage app on iOS get the same labels?

<!-- rationale
risk: Low. The change adds labels and an endorsement step inside existing communities and the roadmap names no new data source; the exposure is a wrong answer carrying a verified label, which depends on who holds the community admin and expert roles.
cost: Low. The only cost the sources show is community admin time to agree experts and brief them; Microsoft has not published an entitlement specific to community experts and verified answers.
impact: Low. Community admins and community experts act on it; other members see the expert and verified labels in the communities that use them.
-->

<!-- verifier-findings (2026-12-28, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Cost and licensing / licensing: According to Set up Answers in Viva, users without the Knowledge service plan can ask, view, vote on and respond to questions in their communities. | Found: Users without the Viva Engage Knowledge service plan don't have the full Answers experience. Those users can ask questions, and view, vote, and respond to questions from communities in which they're a member. | Fix: After this sentence, add: 'The Core licensing page, in its Workplace Search and Copilot 365 section, instead says users without Answers licences can view Question posts but cannot interact with them or post new questions; Microsoft's descriptions differ.' Cite https://learn.microsoft.com/viva/engage/manage-engage-licenses-microsoft-365#viva-engage-content-in-workplace-search-and-copilot-365, which states 'Users without Answers licenses can view Question posts, but can't interact with them, and can't post new questions.' | Source: https://learn.microsoft.com/viva/engage/eac-answers-overview-set-up
- [supported, minor] controls[1].note; Governance controls / role: Community admins can assign up to 100 other community admins. | Found: Community admins can assign up to 100 other community admins. | Fix: Append to controls[1].note and mirror in the rendered table: 'The beta Graph community reference instead limits community owners to 100 users.' Cite https://learn.microsoft.com/graph/api/resources/community?view=graph-rest-beta, whose owners description says 'The admins of the community. Limited to 100 users.' | Source: https://learn.microsoft.com/viva/engage/eac-key-admin-roles-permissions
-->
