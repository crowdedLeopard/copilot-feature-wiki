---
kind: "concept"
title: "Teams calling policy: which calling features does each user get?"
slug: "calling-policy"
summary: "A Teams calling policy is a named set of Teams admin center settings that decides which calling features, such as private calling, call recording, transcription, captions and Copilot in calls, are available to the users and groups it is assigned to."
created: "2026-12-06"
updated: "2026-12-06"
version: 1
tags: ["calling-policy","teams","policy","admin-controls","powershell","teams-phone","recording-consent","copilot"]
covers: []
sources:
  - title: "Calling policies in Teams"
    url: "https://learn.microsoft.com/microsoftteams/teams-calling-policy"
    kind: "learn"
  - title: "Manage Microsoft Copilot in Teams calls"
    url: "https://learn.microsoft.com/microsoftteams/copilot-teams-calling-transcription"
    kind: "learn"
  - title: "Configure call recording, transcription, and captions in Teams"
    url: "https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions"
    kind: "learn"
  - title: "Assign policies in Teams – getting started"
    url: "https://learn.microsoft.com/microsoftteams/policy-assignment-overview"
    kind: "learn"
  - title: "Assign policies to users and groups"
    url: "https://learn.microsoft.com/microsoftteams/assign-policies-users-and-groups"
    kind: "learn"
  - title: "Assign policies to large sets of users in your school"
    url: "https://learn.microsoft.com/microsoftteams/batch-group-policy-assignment-edu"
    kind: "learn"
  - title: "Teams settings and policies reference"
    url: "https://learn.microsoft.com/microsoftteams/settings-policies-reference"
    kind: "learn"
  - title: "Use Microsoft Teams administrator roles to manage Teams"
    url: "https://learn.microsoft.com/microsoftteams/using-admin-roles"
    kind: "learn"
  - title: "Manage Interpreter agent for your organization"
    url: "https://learn.microsoft.com/microsoftteams/interpreter-agent-teams"
    kind: "learn"
  - title: "Dial pad configuration"
    url: "https://learn.microsoft.com/microsoftteams/dial-pad-configuration"
    kind: "learn"
  - title: "Set-CsTeamsCallingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy"
    kind: "learn"
  - title: "New-CsTeamsCallingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/new-csteamscallingpolicy"
    kind: "learn"
  - title: "Grant-CsTeamsCallingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamscallingpolicy"
    kind: "learn"
related: ["meeting-policy","recording-consent","interpreter-agent","live-captions","microsoft-teams-copilot-summary-for-transferred-calls","microsoft-teams-new-policy-setting-to-require-explicit-consent-for-recording-and-transcrip"]
controls:
  - governs: "Creation of a custom calling policy"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Voice > Calling policies > Add"
      docs: "https://learn.microsoft.com/microsoftteams/teams-calling-policy"
    api:
      kind: "powershell"
      call: "New-CsTeamsCallingPolicy -Identity <policy name>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/new-csteamscallingpolicy"
    note: "Parameters not set are taken from the Global policy instance."
  - governs: "Which group receives a calling policy, and its rank"
    scope: "group"
    ui:
      surface: "Teams admin center"
      path: "Voice > Calling policies > Group policy assignment > Add group"
      docs: "https://learn.microsoft.com/microsoftteams/assign-policies-users-and-groups"
    api:
      kind: "powershell"
      call: "Grant-CsTeamsCallingPolicy -Group <group> -PolicyName <policy name> -Rank <rank>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamscallingpolicy"
    note: "A direct user assignment overrides it. Rank 1 is highest; without a rank the assignment gets the lowest."
  - governs: "Which calling policy an individual user holds"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Voice > Calling policies > policy > Assign users"
      docs: "https://learn.microsoft.com/microsoftteams/assign-policies-users-and-groups"
    api:
      kind: "powershell"
      call: "Grant-CsTeamsCallingPolicy -Identity <user> -PolicyName <policy name>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamscallingpolicy"
    note: "Takes precedence over group and Global policies."
  - governs: "Whether users can use Teams calling at all (Make private calls)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Voice > Calling policies > policy > Edit > Make private calls"
      docs: "https://learn.microsoft.com/microsoftteams/teams-calling-policy"
    api:
      kind: "powershell"
      call: "Set-CsTeamsCallingPolicy -Identity <policy name> -AllowPrivateCalling $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy"
    note: "Off turns off all calling functionality in Teams. On by default."
  - governs: "Whether users' 1:1 Teams and PSTN calls can be recorded"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Voice > Calling policies > policy > Cloud recording for calling"
      docs: "https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions"
    api:
      kind: "powershell"
      call: "Set-CsTeamsCallingPolicy -Identity <policy name> -AllowCloudRecordingForCalls $true"
      docs: "https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions"
    note: "Off by default in the settings reference."
  - governs: "Whether users can transcribe calls"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Voice > Calling policies > policy > Transcription"
      docs: "https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions"
    api:
      kind: "powershell"
      call: "Set-CsTeamsCallingPolicy -Identity <policy name> -AllowTranscriptionForCalling $true"
      docs: "https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions"
    note: "Off by default. Copilot after the call depends on it."
  - governs: "Whether and how Copilot is available in Teams calls"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Voice > Calling policies > policy > Copilot"
      docs: "https://learn.microsoft.com/microsoftteams/copilot-teams-calling-transcription"
    api:
      kind: "powershell"
      call: "Set-CsTeamsCallingPolicy -Identity <policy name> -Copilot Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/copilot-teams-calling-transcription"
    note: "Values: Enabled (On), EnabledWithTranscript (On with saved transcript required), Disabled (Off). Users need an add-on Microsoft Copilot licence."
  - governs: "Whether the other participant in a 1:1 call must agree before recording or transcription"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Voice > Calling policies > policy > Edit > Require participant agreement for recording and transcription"
      docs: "https://learn.microsoft.com/microsoftteams/teams-calling-policy"
    api:
      kind: "powershell"
      call: "Set-CsTeamsCallingPolicy -Identity <policy name> -ExplicitRecordingConsent <value>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy"
    note: "Default value Disabled. Covers 1:1 VoIP and PSTN calls, not call queue calls."
  - governs: "Whether real-time captions are available in calls"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Voice > Calling policies > policy > Real-time captions in Teams calls"
      docs: "https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions"
    api:
      kind: "powershell"
      call: "Set-CsTeamsCallingPolicy -Identity <policy name> -LiveCaptionsEnabledTypeForCalling Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions"
    note: "On by default. DisabledUserOverride lets users turn captions on."
  - governs: "Whether Copilot-licensed users can use Interpreter in 1:1 Teams VoIP calls"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsCallingPolicy -Identity <policy name> -AIInterpreter Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/interpreter-agent-teams"
    note: "Enabled by default. Microsoft says PowerShell must be used to manage Interpreter."
confidence: "medium"
dependents: 5
changes:
  - date: "2026-12-06"
    note: "New concept page explaining Teams calling policies: assignment and precedence, the recording, transcription, consent and Copilot settings, and who can change them."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 7 of 93 statements contradicted, 0 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 93
  confirmed: 86
  unconfirmed: 0
  contradicted: 7
  attempts: 1
  hash: "bee81c8f847078c7f228313c98ee6c1e"
---

## What it is

A Teams calling policy is a set of settings that controls which calling and call forwarding features are available to users in Microsoft Teams. Each user has one effective calling policy, and its settings decide which of those features the user gets.

### How it works

Every tenant has a global (Org-wide default) policy that is created automatically. Administrators can edit it, or create custom policies under **Voice > Calling policies** in the Teams admin center, and assign them to individual users, to batches of users or to groups.

When more than one policy could apply, Teams works out the effective policy by precedence:

| Assignment | Effect |
| --- | --- |
| Direct (individual or batch) | Takes precedence over everything else |
| Group | Applies when there is no direct assignment; the highest-ranked group assignment wins, with 1 the highest |
| Global (Org-wide default) | Applies when there is neither |

The settings cover call routing, forwarding and simultaneous ringing, voicemail, delegation, call groups, music on hold, web PSTN calling and spam filtering, and also the AI and compliance features of calls: **Cloud recording for calling**, **Transcription**, **Real-time captions in Teams calls**, **Require participant agreement for recording and transcription** and **Copilot**. Interpreter in 1:1 VoIP calls is set in the same policy through PowerShell only.

The calling policy governs calls, not meetings. Microsoft states that calling policies control Copilot in one-to-one and group calls, while meeting policies control Copilot in scheduled meetings and Meet now. The meeting side is explained on [Teams meeting policy](/concepts/meeting-policy/).

## Why it matters

The calling policy is where an organisation decides whether calls can be recorded or transcribed, and so whether Copilot can work with a call after it ends. Copilot with **On with saved transcript required** only runs once a licensed user starts transcription, and with transcription off Copilot content is not kept after the call. A briefing such as [Copilot summary for transferred calls](/features/microsoft-teams-copilot-summary-for-transferred-calls/) depends on these settings.

The Teams settings reference lists **Cloud recording for calling** and **Transcription** as Off by default, and **Make private calls** and **Real-time captions in Teams calls** as On. Users who are never given a custom policy get whatever the global policy holds, so changing the global policy changes calling for everyone without a direct or group assignment.

## Cost and licensing

Microsoft does not publish a licence or charge for the calling policy itself. Features it switches on have their own licences: Copilot in 1:1 Teams calls needs an add-on Microsoft Copilot licence for the users, and Copilot in PSTN calls also needs a Teams Phone licence and a calling plan. Interpreter in calls is available to users with a Microsoft Copilot licence; its costs are on [Interpreter agent in Teams](/concepts/interpreter-agent/).

## Risks and limits

- **Calls and meetings are governed separately.** Recording, transcription and Copilot set in a calling policy do not reach scheduled meetings or Meet now; Microsoft recommends checking the meeting recording settings too, because different settings for calls and meetings can confuse users.
- **Consent stops at 1:1 calls.** The consent setting in a calling policy covers 1:1 VoIP and PSTN calls; audio conferencing and group calls are managed by the meeting policy, and explicit consent is not supported for call queue calls. See [recording consent](/concepts/recording-consent/).
- **A 1:1 call that becomes a group call keeps its content with the original chat.** Microsoft lists this as a known limitation: added participants cannot reach the recording, transcript and related content after the call.
- **Copilot is not available in end-to-end encrypted calls**, whatever the calling policy says.
- **Make private calls turns off all calling.** Switching it off in a policy removes every Teams calling capability for its users, not just one feature.
- **PowerShell-only settings are easy to miss.** Interpreter in calls has no Teams admin center setting, so reviewing policies in the admin centre alone does not show it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Creation of a custom calling policy</strong><br><small>Tenant</small><br><small class="controls__note">Parameters not set are taken from the Global policy instance.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Calling policies › Add <a href="https://learn.microsoft.com/microsoftteams/teams-calling-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>New-CsTeamsCallingPolicy -Identity &lt;policy name&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/new-csteamscallingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which group receives a calling policy, and its rank</strong><br><small>Group</small><br><small class="controls__note">A direct user assignment overrides it. Rank 1 is highest; without a rank the assignment gets the lowest.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Calling policies › Group policy assignment › Add group <a href="https://learn.microsoft.com/microsoftteams/assign-policies-users-and-groups" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Grant-CsTeamsCallingPolicy -Group &lt;group&gt; -PolicyName &lt;policy name&gt; -Rank &lt;rank&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamscallingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which calling policy an individual user holds</strong><br><small>User</small><br><small class="controls__note">Takes precedence over group and Global policies.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Calling policies › policy › Assign users <a href="https://learn.microsoft.com/microsoftteams/assign-policies-users-and-groups" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Grant-CsTeamsCallingPolicy -Identity &lt;user&gt; -PolicyName &lt;policy name&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/grant-csteamscallingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can use Teams calling at all (Make private calls)</strong><br><small>User</small><br><small class="controls__note">Off turns off all calling functionality in Teams. On by default.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Calling policies › policy › Edit › Make private calls <a href="https://learn.microsoft.com/microsoftteams/teams-calling-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsCallingPolicy -Identity &lt;policy name&gt; -AllowPrivateCalling $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users' 1:1 Teams and PSTN calls can be recorded</strong><br><small>User</small><br><small class="controls__note">Off by default in the settings reference.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Calling policies › policy › Cloud recording for calling <a href="https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsCallingPolicy -Identity &lt;policy name&gt; -AllowCloudRecordingForCalls $true</code> <a href="https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can transcribe calls</strong><br><small>User</small><br><small class="controls__note">Off by default. Copilot after the call depends on it.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Calling policies › policy › Transcription <a href="https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsCallingPolicy -Identity &lt;policy name&gt; -AllowTranscriptionForCalling $true</code> <a href="https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether and how Copilot is available in Teams calls</strong><br><small>User</small><br><small class="controls__note">Values: Enabled (On), EnabledWithTranscript (On with saved transcript required), Disabled (Off). Users need an add-on Microsoft Copilot licence.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Calling policies › policy › Copilot <a href="https://learn.microsoft.com/microsoftteams/copilot-teams-calling-transcription" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsCallingPolicy -Identity &lt;policy name&gt; -Copilot Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/copilot-teams-calling-transcription" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the other participant in a 1:1 call must agree before recording or transcription</strong><br><small>User</small><br><small class="controls__note">Default value Disabled. Covers 1:1 VoIP and PSTN calls, not call queue calls.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Calling policies › policy › Edit › Require participant agreement for recording and transcription <a href="https://learn.microsoft.com/microsoftteams/teams-calling-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsCallingPolicy -Identity &lt;policy name&gt; -ExplicitRecordingConsent &lt;value&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether real-time captions are available in calls</strong><br><small>User</small><br><small class="controls__note">On by default. DisabledUserOverride lets users turn captions on.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Calling policies › policy › Real-time captions in Teams calls <a href="https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsCallingPolicy -Identity &lt;policy name&gt; -LiveCaptionsEnabledTypeForCalling Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot-licensed users can use Interpreter in 1:1 Teams VoIP calls</strong><br><small>User</small><br><small class="controls__note">Enabled by default. Microsoft says PowerShell must be used to manage Interpreter.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsCallingPolicy -Identity &lt;policy name&gt; -AIInterpreter Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/interpreter-agent-teams" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Teams Administrator, Teams Communications Administrator and Teams Telephony Administrator can manage calling policies; Teams Reader can read the Teams admin center but not change it. A custom policy created with `New-CsTeamsCallingPolicy` takes every parameter it does not set from the Global policy, and `Set-CsTeamsCallingPolicy` changes only the parameters it is given.

The **Copilot** setting interacts with **Transcription**: to keep Copilot available only during calls, turn Copilot on and transcription off. Group assignment by `Grant-CsTeamsCallingPolicy -Group` needs Teams PowerShell module 4.5.1-preview or later.

The Activity log in the Teams admin center (**Dashboard > Activity Log > View details**) shows group policy operations from the admin centre and PowerShell, and batch operations for more than 20 users, for the last 30 days. Participants' consent choices appear in the Purview audit log, under the **Added information about call participants** filter in the Teams calling audit logs.

## What to check

- Open the Global (Org-wide default) calling policy and confirm what Cloud recording for calling, Transcription and Copilot are set to.
- List group assignments on the Group policy assignment tab and check their ranks against users who belong to more than one group.
- Compare each calling policy's recording, transcription and Copilot settings with the meeting policy the same users hold.
- Decide whether 1:1 calls need Require participant agreement for recording and transcription, and set it in the policies that do.
- Run `Get-CsTeamsCallingPolicy` to see AIInterpreter and other settings the admin centre does not show.

## Open questions

- Which value is the default for the Copilot setting? The Teams settings reference lists On with saved transcript required, while the page on Copilot in Teams calls says On (Enabled) is the default.
- Microsoft's pages differ on group calls: the Copilot page says calling policies control Copilot in group calls, while the consent setting leaves group calls to the meeting policy. Which policy governs recording and transcription in an unscheduled group call?
- What do the EnableSpendLimits and CallingSpendUserLimit parameters in the cmdlet reference cap, and in what unit?

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Cost and licensing: Interpreter sentence / licensing: Interpreter in calls is available to users with a Microsoft Copilot licence, without stating the other required licences. | Found: Users must meet all the following requirements: An eligible Microsoft 365 base license. An eligible Microsoft Teams license. A Microsoft Copilot license. | Fix: Replace the sentence's licensing clause with 'Interpreter in 1:1 Teams VoIP calls requires an eligible Microsoft 365 base licence, an eligible Teams licence and a Microsoft Copilot licence.' Keep the existing link to the Interpreter concept for costs. Source: https://learn.microsoft.com/microsoftteams/interpreter-agent-teams. | Source: https://learn.microsoft.com/microsoftteams/interpreter-agent-teams
- [contradicted, blocker] Governance controls: administrator roles / role: Teams Administrator can manage calling policies without the stated qualification that its account needs a valid Teams licence. | Found: Manage voice, including calling policies, phone number inventory and assignment, and voice application policies. 1,3 3 Teams administrator account must have a valid Teams license. | Fix: Add after the sentence naming the three administrator roles: 'For these voice-management capabilities, the administrator account must have a valid Teams licence.' Source: https://learn.microsoft.com/microsoftteams/using-admin-roles. | Source: https://learn.microsoft.com/microsoftteams/using-admin-roles
- [contradicted, blocker] Governance controls: administrator roles / role: Teams Communications Administrator can manage calling policies without the stated qualification that its account needs a valid Teams licence. | Found: Manage voice, including calling policies, phone number inventory and assignment, and resource account creation and management. 1,3 3 Teams administrator account must have a valid Teams license. | Fix: Add after the sentence naming the three administrator roles: 'For these voice-management capabilities, the administrator account must have a valid Teams licence.' Source: https://learn.microsoft.com/microsoftteams/using-admin-roles. | Source: https://learn.microsoft.com/microsoftteams/using-admin-roles
- [contradicted, blocker] Governance controls: administrator roles / role: Teams Telephony Administrator can manage calling policies without the stated qualification that its account needs a valid Teams licence. | Found: Manage voice and telephony, including calling policies, phone number management and assignment, voice applications, and resource account creation and management. 1,3 3 Teams administrator account must have a valid Teams license. | Fix: Add after the sentence naming the three administrator roles: 'For these voice-management capabilities, the administrator account must have a valid Teams licence.' Source: https://learn.microsoft.com/microsoftteams/using-admin-roles. | Source: https://learn.microsoft.com/microsoftteams/using-admin-roles
- [contradicted, blocker] Open questions: group calls / absence: Which policy governs recording and transcription in an unscheduled group call remains an open documentation question. | Found: Meeting policies: These policies control user permissions for recording and transcription in Teams meetings and group calls. | Fix: Remove the group-call open-question bullet. The existing distinction between Copilot and consent can remain; Microsoft documents group-call recording and transcription as governed by meeting policies at https://learn.microsoft.com/microsoftteams/recording-transcription-overview. | Source: https://learn.microsoft.com/microsoftteams/recording-transcription-overview
- [contradicted, blocker] Open questions: spending parameters / absence: What EnableSpendLimits and CallingSpendUserLimit cap remains undocumented. | Found: The maximum amount a user can spend on outgoing PSTN calls, including all calls made through Pay-as-you-go Calling Plans and any overages on plans with bundled minutes. | Fix: Narrow the bullet to 'In what unit is CallingSpendUserLimit expressed?' The reference already states that CallingSpendUserLimit limits outgoing PSTN spending, including pay-as-you-go calls and bundled-plan overages, and EnableSpendLimits enables or disables PSTN spend limits. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Cost and licensing / licensing: The Copilot calls documentation additionally requires a calling plan for PSTN users. | Found: For Public Switched Telephone Network (PSTN) calls, also assign a Teams Phone license and have a calling plan for your users. | Fix: Attribute the requirement to the Copilot calls article and add: 'The Teams Phone licensing page says a Microsoft Calling Plan licence is required when Microsoft supplies PSTN access; when another PSTN operator supplies it, Microsoft does not require that additional licence.' See https://learn.microsoft.com/microsoftteams/teams-phone-licensing. | Source: https://learn.microsoft.com/microsoftteams/copilot-teams-calling-transcription
- [supported, minor] controls[7].api / command: Set-CsTeamsCallingPolicy -Identity <policy name> -ExplicitRecordingConsent <value> configures explicit recording consent. | Found: This setting controls whether users must provide or obtain explicit consent before recording a 1:1 PSTN or Teams call. Possible values: Enabled; Disabled. | Fix: Add to the row note: 'The Set-CsTeamsCallingPolicy reference still says ExplicitRecordingConsent has not been released and has no effect, while the calling-policy and call-recording articles document participant-agreement enforcement.' Keep the command; disclose the conflicting reference warning. Sources: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy and https://learn.microsoft.com/microsoftteams/call-recording-transcription-captions. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy
- [contradicted, minor] What to check: compare with meeting policy / consistency: Every control the checklist tells readers to review has a corresponding controls-table row. | Found: Compare each calling policy's recording, transcription and Copilot settings with the meeting policy the same users hold. The controls table contains calling-policy controls but no meeting-policy control. | Fix: Remove the checklist bullet 'Compare each calling policy's recording, transcription and Copilot settings with the meeting policy the same users hold.' The calls-versus-meetings caution and meeting-policy link can remain in the body; do not add a new control row.
- [supported, minor] Risks and limits; Cost and licensing; Open questions / behaviour: Some verified scope and licensing qualifications rely on Microsoft pages missing from the concept's sources. | Found: Meeting policies: These policies control user permissions for recording and transcription in Teams meetings and group calls. | Fix: Add these Microsoft pages to sources together: https://learn.microsoft.com/microsoftteams/recording-transcription-overview (meeting and group-call recording/transcription scope) and https://learn.microsoft.com/microsoftteams/teams-phone-licensing (Microsoft Calling Plan versus other PSTN operators). | Source: https://learn.microsoft.com/microsoftteams/recording-transcription-overview
-->
