---
title: "Microsoft Teams: Decorate your background AI effect for GCC and GCC High (Teams Premium)"
slug: "microsoft-teams-decorate-your-background-for-gcc-and-gcc-high-environments-premium"
roadmapId: 419811
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams Premium users in GCC and GCC High can use AI to decorate their meeting video background on Windows and Mac desktops. Microsoft documents no admin switch for it; the Teams Premium licence decides who gets it."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["GCC","GCC High"]
platforms: ["Desktop","Mac"]
targetDate: "September CY2025"
previewDate: null
risk: "low"
cost: "medium"
impact: "low"
defaultState: "user-opt-in"
action: "prepare"
licensing:
  model: "add-on"
  notes: "Requires a Teams Premium licence, an add-on licensed per user that needs a Teams licence alongside it. Microsoft's licensing comparison lists the feature under Teams Premium and not under Teams, after the April 1, 2026 licensing update."
audiences: ["m365-admin","finops","change-adoption"]
tags: ["teams","teams-premium","image-generation","meeting-policy","licensing","ai","gcc","gcc-high"]
sources:
  - title: "Microsoft Teams Premium - Overview for admins"
    url: "https://learn.microsoft.com/microsoftteams/enhanced-teams-experience"
    kind: "learn"
  - title: "Microsoft Teams Premium licensing"
    url: "https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/licensing-enhance-teams"
    kind: "learn"
  - title: "Overview of AI in Microsoft Teams for IT admins"
    url: "https://learn.microsoft.com/microsoftteams/copilot-ai-agents-overview"
    kind: "learn"
  - title: "IT Admins- Manage and create custom meeting backgrounds for Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/custom-meeting-backgrounds"
    kind: "learn"
  - title: "Set-CsTeamsMeetingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 419811"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=419811"
    kind: "roadmap"
  - title: "Which users hold the Teams Premium licence that makes the effect available (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold the Teams Premium licence that makes the effect available (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["teams-premium","image-generation","meeting-policy","licensing","microsoft-teams-branded-meeting-reactions"]
controls:
  - governs: "Which users hold the Teams Premium licence that makes the effect available"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Needs at least License or User Administrator. The licence carries other Teams Premium features too, not this one alone."
  - governs: "Which background effects a user can configure in meetings"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting Policies > policy > Audio and Video > Participants can use video effects"
      docs: "https://learn.microsoft.com/microsoftteams/custom-meeting-backgrounds"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -VideoFiltersMode NoFilters"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    note: "Existing control. Learn does not say whether any value removes Decorate my background; the Teams Premium overview says admins cannot turn that feature on or off."
  - governs: "Switch for Decorate my background on its own, for the tenant or by policy"
    scope: "tenant"
    ui: null
    api: null
    note: "The Teams Premium overview answers \"No, contact support for assistance.\" to whether admins can turn the feature on or off."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2025-09-04T23:15:49"
changes:
  - date: "2026-12-07"
    note: "New briefing: Decorate your background for GCC and GCC High, with its Teams Premium licensing and the absence of an admin switch."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 47 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-07"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 47
  confirmed: 43
  unconfirmed: 3
  contradicted: 1
  attempts: 1
  hash: "20a5b2f5f61de9718a30d1256542d322"
---

## What's changing

Decorate your background, a generative AI background effect for Teams meetings, is being made available to tenants in the GCC and GCC High clouds. The roadmap item describes it as using AI to change what others see of a user's physical meeting space, for example tidying the room or adding virtual plants or festive decorations, and states that it requires a Teams Premium licence.

Microsoft's Teams Premium overview describes it as "Decorate my background - Your users can use AI to decorate their backgrounds" and, asked whether admins can turn it on or off, answers "No, contact support for assistance", with no admin control documented. Each licensed user chooses whether to apply it. The same page lists support on the Windows and Mac desktop clients, and no support on mobile, web or either VDI optimisation.

The roadmap record gives the status as Rolling out, release phase General Availability, for Desktop and Mac in GCC and GCC High, with a target of September CY2025. That target is well past and the status has not moved to Launched. Microsoft's Teams Premium licensing comparison notes the feature as "also available in GCC" and does not mention GCC High, so the two sources differ on GCC High.

## Why it matters

For a government tenant the point is not the cosmetic effect but that it is a generative AI feature applied to users' live camera video, with no tenant or policy switch documented for it. If nobody acts, every user who holds a Teams Premium licence can use it on supported desktops once it reaches the tenant; the licence assignment is the documented way to decide who has it.

Microsoft Learn publishes no admin article for the feature, so data handling questions (where the image is processed, whether anything is kept) have no documented answer at the time of writing (December 2026). Compliance teams in GCC High tenants will want that answered, and the route Microsoft gives for switching it off is a support request.

## Risk assessment

**Data exposure**
- The effect works on the user's camera image of their surroundings. Microsoft Learn does not describe where that processing runs or what is retained at the time of writing (December 2026); no control covers it beyond the licence.
- Other meeting participants see the decorated video, as they would any background.

**Security & identity**
- No change described: the roadmap and Learn describe a visual effect on the user's own video, with no new role or connection mentioned.

**Autonomy & actions**
- No change: the effect alters only how the user's video looks and takes no other action.

**Change & support**
- The Teams Premium overview says admins cannot turn the feature on or off and points them to support, so an organisation that does not want AI-altered backgrounds has no documented self-service setting.
- The Teams Premium overview lists the feature as not supported on mobile, web or VDI, which can generate service desk questions in mixed estates.

## Cost and licensing

- **Licence:** a Teams Premium licence. The [Teams Premium licensing](https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/licensing-enhance-teams) page lists "Users can decorate their backgrounds (also available in GCC)" under Teams Premium and not under Teams, and places Decorate my background among features applied at the attendee/user level, which benefit only the licensed user.
- **Model:** Teams Premium is licensed on a per-user subscription basis, and the [Teams Premium overview](https://learn.microsoft.com/microsoftteams/enhanced-teams-experience) states that users need both a Teams licence and a Teams Premium licence.
- **Licensing update:** both pages note that from April 1, 2026 some former Teams Premium features are included with Teams Enterprise; the current comparison still lists this feature under Teams Premium and not under Teams.
- **Trials:** the licensing page states that Teams Premium self-service trials are not available for Government customers.

## Scope

- **Users:** Teams Premium licensed users; the feature applies at the attendee/user level.
- **Tenants:** the licensing page lists GCC, GCC High and DoD among tenant types that can buy Teams Premium. The roadmap item covers GCC and GCC High.
- **Platforms:** Windows and Mac desktop clients. The Teams Premium overview lists no support on mobile, web, VDI WebRTC classic optimisation or VDI SlimCore-based optimisation.
- **Roles:** licences are assigned by at least a License or User Administrator.
- **Rollout:** Rolling out, General Availability, target September CY2025.

## Governance guidance

### Before rollout
- Take stock of which users in the GCC or GCC High tenant hold Teams Premium (Microsoft 365 admin center > Billing > Licenses), since that licence is what makes the effect available.
- Agree with the compliance team whether AI-altered camera backgrounds are acceptable in your meetings, given that Learn does not document where the processing runs.
- Raise a support case if the organisation needs the feature turned off, as the Teams Premium overview directs.

### At rollout
- Tell Teams Premium users, through meeting etiquette guidance, when decorated backgrounds are unsuitable, such as external or formal meetings.
- Brief the service desk that the feature is supported on the Windows and Mac desktop clients and not on mobile, web or VDI.
- Test in a pilot meeting policy whether setting Participants can use video effects to Off also removes Decorate my background, before relying on it.

### After rollout
- Record the result of the video effects test so the answer is ready if a decorated background prompts a complaint.
- Re-check the Decorate my background row in the Teams Premium overview for an admin control.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users hold the Teams Premium licence that makes the effect available</strong><br><small>User</small><br><small class="controls__note">Needs at least License or User Administrator. The licence carries other Teams Premium features too, not this one alone.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which background effects a user can configure in meetings</strong><br><small>User</small><br><small class="controls__note">Existing control. Learn does not say whether any value removes Decorate my background; the Teams Premium overview says admins cannot turn that feature on or off.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting Policies › policy › Audio and Video › Participants can use video effects <a href="https://learn.microsoft.com/microsoftteams/custom-meeting-backgrounds" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -VideoFiltersMode NoFilters</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Switch for Decorate my background on its own, for the tenant or by policy</strong><br><small>Tenant</small><br><small class="controls__note">The Teams Premium overview answers &quot;No, contact support for assistance.&quot; to whether admins can turn the feature on or off.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The documented control over who can use Decorate my background is the Teams Premium licence; it also carries other Teams Premium features, so removing it affects more than this effect. The video effects meeting policy determines which background effects a user can configure, but Microsoft Learn does not say how its values treat Decorate my background, and the Teams Premium overview says admins cannot turn this feature on or off. Treat that row as untested for this feature. Assigning licences needs at least the License or User Administrator role.

## Open questions

- Where is the camera image processed when a user applies Decorate my background in GCC and GCC High, and is any image retained? Watch the Teams Premium overview and Microsoft's GCC High service descriptions.
- Does setting Participants can use video effects to Off, or VideoFiltersMode to NoFilters, remove Decorate my background? Watch the meeting policy audio and video settings page.
- Is the feature live in GCC High, given that the Learn licensing comparison mentions only GCC? Watch the roadmap item and Message center.
- Will Microsoft add a tenant or policy setting in place of the support-request route? Watch the Teams Premium overview.

<!-- rationale
risk: Low. The effect changes only how a licensed user's own video background looks in meetings; the open point is that Microsoft Learn does not describe where the image processing runs.
cost: Medium. The feature needs the Teams Premium add-on, licensed per user on top of a Teams licence; tenants that already hold Teams Premium pay nothing extra for it.
impact: Low. Only Teams Premium licensed users on the Windows and Mac desktop clients who choose the effect notice it, along with the people who see their video.
-->

<!-- verifier-findings (2026-12-07, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions; rationale: risk / behaviour: The effect alters only the appearance of the user's video and takes no other action. | Found: Searched: Teams Decorate background effect actions only camera video. Read roadmap, Premium overview, AI overview and support article. They describe generation and application of backgrounds but do not state an exhaustive no-other-actions guarantee. | Fix: Replace the Autonomy & actions sentence with 'The documented user action is to generate and apply a decorated meeting background.' In the risk rationale replace 'changes only how' with 'changes how'. Cite https://support.microsoft.com/office/change-your-background-in-microsoft-teams-meetings-f77a2381-443a-499d-825e-509a140f4780.
- [unsupported, blocker] Risk assessment: Data exposure / absence: No control covers the feature beyond its licence. | Found: Searched: Teams Decorate my background admin switch policy PowerShell VideoFiltersMode disable. Read Premium overview, custom-meeting-backgrounds, meeting-policies-audio-and-video and Set-CsTeamsMeetingPolicy. No source establishes licensing as the sole governance boundary. | Fix: Remove '; no control covers it beyond the licence' from the Data exposure bullet. The verified claim is only that the Teams Premium overview lists no feature-specific admin control and directs admins to support; general background policies also have documented reach.
- [unsupported, blocker] rationale: cost / cost: Tenants that already hold Teams Premium pay nothing extra for the feature. | Found: Searched: Teams Premium decorate background no additional charge included license. Read licensing-enhance-teams, enhanced-teams-experience and copilot-ai-agents-overview. They establish entitlement through Teams Premium but do not explicitly state that no additional charge applies. | Fix: Remove '; tenants that already hold Teams Premium pay nothing extra for it' from the cost rationale. Retain the verified requirement for the Teams Premium add-on, licensed per user on top of a Teams licence.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: defaultState; What's changing; Why it matters; rationale: impact / default: The effect is user-opt-in: eligible licensed users choose whether to generate and apply a decorated background. | Found: Once in the video effects menu, select Decorate. Once you've chosen a theme, select Generate to preview options. Select Apply and turn on video to apply a background. | Fix: Add https://support.microsoft.com/office/change-your-background-in-microsoft-teams-meetings-f77a2381-443a-499d-825e-509a140f4780 to sources for the user-choice description. The independent admin-switch search found no dedicated switch. | Source: https://support.microsoft.com/office/change-your-background-in-microsoft-teams-meetings-f77a2381-443a-499d-825e-509a140f4780
- [supported, minor] Why it matters; Risk assessment: Data exposure / behaviour: The user applies an AI-decorated image of their surroundings as their meeting-video background. | Found: Clean up: Tidies up your surroundings, removing clutter and creating a more streamlined and minimalistic aesthetic. Select Apply and turn on video to apply a background. | Fix: Cite https://support.microsoft.com/office/change-your-background-in-microsoft-teams-meetings-f77a2381-443a-499d-825e-509a140f4780 for the description of generating and applying the decorated video background. | Source: https://support.microsoft.com/office/change-your-background-in-microsoft-teams-meetings-f77a2381-443a-499d-825e-509a140f4780
- [supported, minor] controls[1].note; Governance controls; Open questions / applicability: The briefing treats the video-effects policy as unconfirmed for Decorate my background because the Premium overview says there is no admin control. | Found: | Decorate my background | No, contact support for assistance. | No admin control | | Fix: Replace the row note and matching governance caveat with 'This per-user policy controls video-background customization; Off (NoFilters) is documented as "User can't customize their video background." The Teams Premium overview separately lists no admin control for Decorate my background and directs admins to support.' Cite https://learn.microsoft.com/microsoftteams/meeting-policies-audio-and-video alongside the overview; do not claim a verified Decorate-specific blocking result. | Source: https://learn.microsoft.com/microsoftteams/enhanced-teams-experience
- [supported, minor] What's changing; Open questions / availability: The licensing comparison mentions GCC but not GCC High for this feature, which the briefing describes as the sources differing on GCC High. | Found: Users can decorate their backgrounds (also available in GCC) | Fix: Replace 'so the two sources differ on GCC High' with 'so Learn does not explicitly address GCC High in that row, while the roadmap lists both clouds'. An omission is not an explicit disagreement about availability. | Source: https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/licensing-enhance-teams
- [contradicted, minor] front matter: action / consistency: The prepare action rating fits an optional user-chosen capability whose verified default is user-opt-in. | Found: action: "prepare" defaultState: "user-opt-in" Each licensed user chooses whether to apply it. | Fix: Set action to 'review'. The standard assigns review to optional capabilities that change nothing until a user chooses them; no supplied notice imposes an administrator deadline.
- [supported, minor] Governance guidance: Before rollout / admin-path: Microsoft 365 admin center > Billing > Licenses is the starting page for taking stock of Teams Premium licence holders. | Found: In the admin center, go to the Billing > Licenses page. Select a product. Direct user assignments If a license is assigned directly to a user, the user appears individually in the list of assignments for that product. | Fix: Extend the parenthetical route to 'Microsoft 365 admin center > Billing > Licenses > product'. Add the qualification 'Group-based assignments appear as groups rather than individual users' to the take-stock instruction, as documented at https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users. | Source: https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users
-->
