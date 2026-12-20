---
title: "Microsoft Teams: Ask Copilot from search on mobile"
slug: "microsoft-teams-ask-copilot-from-search-on-mobile"
roadmapId: 571299
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams on iOS and Android adds an Ask Copilot suggestion and button to search, opening Copilot with the typed query. It turns on automatically from mid-November 2026; Microsoft says no admin action is required."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","iOS"]
targetDate: "November CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "high"
defaultState: "on"
action: "prepare"
licensing:
  model: "mixed"
  notes: "MC1523087 says the feature follows existing Copilot licensing. Learn says users need a Microsoft Copilot licence and licences for the Microsoft 365 apps and services where they use Copilot, and that Copilot Chat is included with eligible Microsoft 365 licences. Nothing specific to this feature is published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","mobile","m365-copilot","copilot-chat"]
sources:
  - title: "Microsoft 365 Roadmap 571299"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=571299"
    kind: "roadmap"
  - title: "MC1523087: Microsoft Teams Mobile: Ask Copilot from Search"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1523087"
    kind: "message-center"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Manage Copilot Chat"
    url: "https://learn.microsoft.com/copilot/manage/manage-copilot-chat"
    kind: "learn"
  - title: "Overview of agent and app management and governance in Teams admin center"
    url: "https://learn.microsoft.com/microsoftteams/manage-apps"
    kind: "learn"
  - title: "Update-M365TeamsApp"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    kind: "learn"
videos: []
related: ["microsoft-teams-unified-agent-and-app-availability-management-across-m365-and-teams-admin","microsoft-teams-copilot-in-the-queues-app-on-mobile"]
controls:
  - governs: "Whether the Copilot app is available in Teams"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > app > Allow or Block"
      docs: "https://learn.microsoft.com/microsoftteams/manage-apps"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app-id> -IsBlocked <Boolean>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "Teams Administrator role. Learn documents this for Copilot Chat in Teams; it does not say whether the Ask Copilot entry in mobile search follows it."
  - governs: "A dedicated switch for Ask Copilot in Teams mobile search"
    scope: "tenant"
    ui: null
    api: null
    note: "None documented at the time of writing (November 2026); the Copilot app setting above is the closest documented control."
confidence: "medium"
created: "2026-11-22"
updated: "2026-12-20"
roadmapModified: "2026-12-01T23:59:32"
changes:
  - date: "2026-11-22"
    note: "New briefing: Ask Copilot suggestion and button in Teams mobile search, rolling out in November 2026 with no admin action required."
  - date: "2026-11-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 41 statements confirmed"
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 53 statements not yet confirmed"
  - date: "2026-12-02"
    note: "Corrected: the Manage Copilot Chat page links to the Integrated Apps blocking instructions rather than listing the steps; roadmap status now given as Launched."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 50 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 58 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-20"
    note: "Corrected the Microsoft Copilot licence requirement to the current wording (no qualifying Microsoft 365 subscription needed to buy it), cited the Copilot overview for Copilot Chat eligibility, and raised impact to high."
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 59 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 3
verification:
  status: "held"
  date: "2026-12-20"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 59
  confirmed: 58
  unconfirmed: 0
  contradicted: 1
  attempts: 2
  hash: "3775a5eca74d3aa1b7661e1502155e60"
---

## What's changing

Teams on iOS and Android is adding two ways to start a Copilot conversation from search. According to Microsoft's notice MC1523087, once a user types two or more words in the search box, a suggestion to ask Copilot appears alongside the usual search suggestions. After the user presses Enter, an **Ask Copilot** button stays at the top of the search results page. Selecting either option opens Copilot with the user's query, so the user can get an answer and ask follow-up questions without leaving search.

The roadmap item (571299) gives the status as Launched, with a target of November CY2026, release phase General Availability, cloud Worldwide (Standard Multi-Tenant) and platforms Android and iOS. MC1523087 says rollout begins in mid-November 2026 and is expected to finish by late November 2026. It sets no act-by date and says no admin action is required.

Microsoft Learn does not describe this feature at the time of writing (November 2026), so what this page says about its behaviour is the roadmap's and the Message Center notice's description.

## Why it matters

The notice says the feature turns on automatically when rollout reaches your organisation, so the Copilot entry point will appear in Teams mobile search without anyone choosing it. It also says the feature follows existing Copilot licensing and admin controls, which means the decisions you have already made about Copilot are the ones that apply, but Microsoft has not said which of those controls hides this entry.

The wiki's view is that this is a communication and support task, not a configuration project: tell users and the service desk what the new suggestion is, and test on a device before rollout lands so you know what your own tenant's users will see. The notice itself suggests informing users and updating internal Teams mobile search guidance.

## Risk assessment

**Data exposure**
- Selecting the suggestion or the **Ask Copilot** button opens Copilot with the user's query (MC1523087), so text typed as a search becomes a Copilot prompt. Microsoft has not said whether anything beyond the query text is passed on; confirm during testing.

**Security & identity**
- The notice says the feature follows existing Copilot licensing and admin controls. Learn says blocking Copilot through Integrated Apps is a tenant-wide control that blocks Copilot in Teams, among other places, but it does not say whether this search entry follows that block or the Copilot app setting in the Teams admin center.

**Autonomy & actions**
- The roadmap description and the notice describe answering questions and follow-up questions; neither describes Copilot taking actions on the user's behalf.

**Change & support**
- A new suggestion and button appear in Teams search on iOS and Android during the mid-to-late November 2026 rollout window. Users who did not expect Copilot in search will ask the service desk where it came from and whether they have to use it.

## Cost and licensing

No separate licence is stated for this feature. MC1523087 says it follows existing Copilot licensing. The [Microsoft Copilot requirements](https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements) page says users need a Microsoft Copilot licence and licences for the Microsoft 365 apps and services where they plan to use Copilot, and that Microsoft Copilot can be purchased without a qualifying Microsoft 365 subscription. The [Microsoft Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) says Copilot Chat (Basic) is included with eligible Microsoft 365 licences. Which of the two opens from Teams search for a given user is not stated.

No meter is stated in the roadmap record or the notice. A licence, meter or charge specific to this feature is not yet published. The cost the sources show is indirect: admin time to communicate the change and update guidance.

## Scope

The roadmap item lists Android and iOS as platforms and Worldwide (Standard Multi-Tenant) as the cloud. The notice gives the rollout window as mid-November 2026 to late November 2026 and describes it as General Availability.

The Copilot requirements page says Copilot in Teams is available on supported Windows, Mac, web, Android and iOS clients, and that users need a work or school account in Microsoft Entra ID. Which users see the suggestion, and whether that depends on holding a Copilot licence, is not stated. Managing the Copilot app in the Teams admin center needs a Teams Administrator role, which the Teams admin center page states for using that centre.

## Governance guidance

### Before rollout
- Tell the service desk and Teams champions that a Copilot suggestion will appear in Teams mobile search on iOS and Android from mid-November 2026 (MC1523087).
- Check the status of the Copilot app in the Teams admin center (Teams apps > Manage apps) so that availability matches what you intend for users.
- Update internal Teams mobile search guidance, as the notice suggests, to say what the suggestion and the **Ask Copilot** button do.

### At rollout
- Test on one iOS and one Android device: type two or more words in Teams search, check for the suggestion, press Enter and check for the **Ask Copilot** button.
- Repeat the test with a user who holds a Copilot licence and one who does not, and record which Copilot experience opens in each case, because Microsoft has not said.
- If you block the Copilot app in the Teams admin center, test again to see whether the entry disappears from search; Microsoft has not said it will.

### After rollout
- Confirm the entry has reached your tenant by the end of the window the notice gives (late November 2026).
- Collect service desk questions about the entry and feed them into your Teams mobile guidance.
- Watch the roadmap item and MC1523087 for any change to the status or to the controls that apply.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Copilot app is available in Teams</strong><br><small>Tenant</small><br><small class="controls__note">Teams Administrator role. Learn documents this for Copilot Chat in Teams; it does not say whether the Ask Copilot entry in mobile search follows it.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Allow or Block <a href="https://learn.microsoft.com/microsoftteams/manage-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app-id&gt; -IsBlocked &lt;Boolean&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>A dedicated switch for Ask Copilot in Teams mobile search</strong><br><small>Tenant</small><br><small class="controls__note">None documented at the time of writing (November 2026); the Copilot app setting above is the closest documented control.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The Teams admin center row is the control Learn documents for Copilot Chat in Teams: Learn says Copilot Chat in Teams is managed through the Copilot app in the Teams admin center and that a single Copilot app is managed for all users, regardless of licence. Learn does not say that this setting governs the Ask Copilot suggestion in search, so test it on a device.

Learn also says blocking Copilot through Integrated Apps in the Microsoft 365 admin center is a tenant-wide control, scoped to specific users or groups if you choose, that blocks Copilot in the Microsoft Copilot app, Teams, Outlook and Copilot Chat on the web. The [Manage Copilot Chat](https://learn.microsoft.com/copilot/manage/manage-copilot-chat) page links to the Integrated Apps blocking instructions. It is a blunt control and blocks far more than this feature. Microsoft Learn documents no switch for the search entry alone at the time of writing (November 2026).

## Open questions

- Does blocking or restricting the Copilot app in the Teams admin center, or blocking Copilot through Integrated Apps, remove the Ask Copilot suggestion and button from Teams mobile search? Watch MC1523087 and the Learn pages on managing Copilot Chat in Teams.
- Which Copilot experience opens from Teams search for licensed and unlicensed users, and does the suggestion appear for users who cannot use Copilot?
- Will Microsoft add a setting that turns off only the Ask Copilot entry in Teams search? Watch the roadmap item and the Teams admin center documentation.
- Is anything beyond the typed query passed to Copilot when the user selects the suggestion or the button?

<!-- rationale
risk: Low. Microsoft's notice describes a shortcut that opens Copilot with the user's query and says it follows existing Copilot licensing and admin controls; no new data store or action is described.
cost: Low. The notice says the feature follows existing Copilot licensing, so the only cost the sources show is admin time to inform users; a licence or charge specific to this feature is not yet published.
impact: High. The suggestion and Ask Copilot button appear automatically in Teams mobile search as rollout reaches the tenant, changing default search behaviour on iOS and Android.
-->

<!-- verifier-findings (2026-12-20, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[0]: governs and note; Governance controls / applicability: The Teams admin center availability control is presented without the additional admin-center requirement for tenants not migrated to unified app management. | Found: If your organization isn't migrated to unified app management, allow or block the agent or app in Teams admin center and under the Integrated apps page in Microsoft 365 admin center. | Fix: Retain controls[0].ui and controls[0].api, but add to controls[0].note and its rendered note: 'If your organization is not migrated to unified app management, Microsoft says to allow or block the app in both the Teams admin center and the Integrated apps page in the Microsoft 365 admin center; migrated organizations can use either center.' The existing https://learn.microsoft.com/microsoftteams/manage-apps citation documents this qualification. | Source: https://learn.microsoft.com/microsoftteams/manage-apps
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Security & identity; Governance controls / applicability: Manage Copilot Chat says Integrated Apps blocking blocks Copilot in Teams. | Found: This setting blocks Copilot in the Microsoft Copilot app, Teams, Outlook, and Copilot Chat on the web for all users. | Fix: Keep the attribution to Manage Copilot Chat, but add: 'The linked Integrated Apps instructions give different guidance: they say the app is blocked only in the Microsoft Copilot application and Outlook, while Teams honors its Teams admin center settings.' Cite https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365#how-to-block-an-app. | Source: https://learn.microsoft.com/copilot/manage/manage-copilot-chat
-->
