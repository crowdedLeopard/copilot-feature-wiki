---
title: "Microsoft Teams: Copilot Chat in chats, channels, calls and meetings for GCC, GCC High and DoD"
slug: "microsoft-teams-copilot-chat-for-chats-channels-calls-and-meetings-in-gcc-gcc-high-and-dod"
roadmapId: 569214
topic: "m365-copilot"
products: ["Microsoft Teams","Microsoft Copilot (Microsoft 365)"]
summary: "Copilot Chat is rolling out to Teams chats, channels, calls and meetings in the US Government clouds. Teams admins should decide who gets the Copilot app in Teams before users find it there."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["GCC","GCC High","DoD"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "October CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "high"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft Copilot Chat is available to users with an eligible Microsoft 365 subscription (Microsoft Copilot requirements). Nothing licence-specific to Copilot Chat in Teams chats, channels, calls and meetings is published."
audiences: ["m365-admin","service-owner","security","change-adoption"]
tags: ["copilot-chat","teams","app-management","web-grounding","licensing","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 569214"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=569214"
    kind: "roadmap"
  - title: "Manage Copilot Chat"
    url: "https://learn.microsoft.com/copilot/manage/manage-copilot-chat"
    kind: "learn"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Overview of AI in Microsoft Teams for IT admins"
    url: "https://learn.microsoft.com/microsoftteams/copilot-ai-agents-overview"
    kind: "learn"
  - title: "Microsoft Copilot (service description)"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Apps for Microsoft 365 that work across application hosts"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    kind: "learn"
  - title: "Manage Teams meeting transcription"
    url: "https://learn.microsoft.com/microsoftteams/copilot-teams-transcription"
    kind: "learn"
  - title: "Pin Microsoft Copilot Chat in the Microsoft 365 apps"
    url: "https://learn.microsoft.com/copilot/implement/pin-copilot-chat-navbar"
    kind: "learn"
  - title: "Whether the Copilot app, which provides Copilot Chat in Teams, is allowed or blocked for the organisation (Teams admin center)"
    url: "https://learn.microsoft.com/microsoftteams/manage-apps"
    kind: "learn"
  - title: "Whether the Copilot app, which provides Copilot Chat in Teams, is allowed or blocked for the organisation (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    kind: "learn"
  - title: "Which users can use the Copilot app in Teams (app permission policies) (Teams admin center)"
    url: "https://learn.microsoft.com/microsoftteams/teams-app-permission-policies"
    kind: "learn"
  - title: "Which users can use the Copilot app in Teams (app permission policies) (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsapppermissionpolicy"
    kind: "learn"
videos: []
related: ["app-management","microsoft-teams-enhanced-copilot-and-ai-controls-for-meetings","m365-copilot-m365-admin-center-usage-reports-copilot-chat-for-gcc-gcc-high-and-dod","m365-copilot-copilot-chat-in-outlook-expands-to-reason-over-inbox-calendar-and-enterprise","web-search"]
controls:
  - governs: "Whether the Copilot app, which provides Copilot Chat in Teams, is allowed or blocked for the organisation"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Manage apps > app > Allow or Block"
      docs: "https://learn.microsoft.com/microsoftteams/manage-apps"
    api:
      kind: "powershell"
      call: "Update-M365TeamsApp -Id <app-id> -IsBlocked <Boolean>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp"
    note: "A single Copilot app is managed for all users, regardless of licence (Manage Copilot Chat)."
  - governs: "Which users can use the Copilot app in Teams (app permission policies)"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Teams apps > Permission policies > policy > Edit > Microsoft apps > Block specific apps or copilot agents and allow all others"
      docs: "https://learn.microsoft.com/microsoftteams/teams-app-permission-policies"
    api:
      kind: "powershell"
      call: "Set-CsTeamsAppPermissionPolicy -Identity <policy name> -DefaultCatalogAppsType BlockedAppList -DefaultCatalogApps <DefaultCatalogApp[]>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsapppermissionpolicy"
    note: "Teams Administrator or higher. Deprecated in favour of app centric management; the cmdlet reference says to make policy changes in the Teams admin center."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-10-27T23:05:02"
changes:
  - date: "2026-11-29"
    note: "New briefing: Copilot Chat in Teams chats, channels, calls and meetings for GCC, GCC High and DoD, with the Teams admin center controls for the Copilot app."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 49 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 49
  confirmed: 45
  unconfirmed: 2
  contradicted: 2
  attempts: 1
  hash: "4f930f2c8c1b534460a50eefbfe20081"
---

## What's changing

Microsoft plans to make Copilot Chat available across Teams chats, channels, calls and meetings in GCC, GCC High and DoD, "helping users stay informed and catch up quickly", in the roadmap item's words. Microsoft Learn has no page for this government-cloud release, so what follows about its behaviour comes from the roadmap and from Microsoft's general Copilot Chat documentation.

The same change reached the worldwide cloud first: the Microsoft 365 Copilot release notes for April 7, 2026 (roadmap 501107) say Copilot Chat "is now accessible across Teams chats, channels, calling, and meetings". Microsoft's Copilot overview says Copilot Chat (Basic) users, who have no Copilot licence, cannot use organisational data through Microsoft Graph, but can upload content with a prompt or "work with open content (Teams and Outlook)". In the Teams Copilot Chat app, responses for users without a Microsoft Copilot licence are grounded only in public web data.

The roadmap item is **Rolling out**, release phase General Availability, with a target of October CY2026, on Android, desktop, iOS, Mac and web. Microsoft has not stated whether it arrives on by default.

Sources disagree on GCC High: the roadmap lists it, while the Microsoft Copilot service description's availability table shows "Copilot in Teams (Chat, Channel, Meetings)" as "Not currently available" in GCC High and available in GCC and DoD.

## Why it matters

Teams is where government users hold their meetings and chat threads, and this change puts Copilot Chat inside those conversations rather than in a separate app. Users without a Copilot licence can work with the chat or meeting they have open, which means content from a conversation can feed a Copilot answer. Expect questions about why Copilot sees some content but not other content, and why licensed and unlicensed colleagues get different answers.

Microsoft has not stated what happens on arrival. If your tenant already allows the Copilot app in Teams for everyone, plan on the assumption that these new entry points follow that setting, and decide now whether that is what you want for each group of users.

## Risk assessment

**Data exposure**
- Copilot Chat (Basic) users can work with open Teams content, so text from a chat, channel or meeting can be included in a prompt. No new access to Microsoft Graph comes with this: Microsoft's overview says Basic users can't use organisational data via Microsoft Graph.
- Microsoft's Teams overview says prompts and responses in Microsoft Copilot and the Copilot Chat app never leave the organisation's Microsoft 365 service boundary, including those that use public web data.

**Security & identity**
- No new identity: users sign in to Teams with their Microsoft Entra account as before. Who may use Copilot Chat in Teams is decided by the Copilot app's status and app permissions in the Teams admin center (rows 1 and 2).

**Autonomy & actions**
- No change described: the roadmap describes help with catching up, not actions taken on a user's behalf.

**Change & support**
- Users will meet Copilot in places they did not before, and licensed and unlicensed users get different grounding. Expect helpdesk questions on the gap, and on GCC High, where the service description and the roadmap disagree on availability.
- Two Microsoft pages disagree on whether blocking the Copilot app in Integrated Apps also blocks it in Teams (see the notes under the controls), so test before relying on it.

## Cost and licensing

**Licence.** The Microsoft Copilot requirements page says Microsoft Copilot Chat is available to users with an eligible Microsoft 365 subscription, and that a Microsoft Copilot licence is not required for eligible users. The Teams AI overview lists the Microsoft Copilot Chat app among Teams features that need no extra licence, just a Microsoft 365 subscription (including G3 and G5) and a Teams licence. The same overview lists Copilot in Teams chats, channels and meetings, the richer experience, under the Microsoft Copilot licence.

**Meters.** Microsoft's Copilot overview says Basic users can reach organisational data through a pay-as-you-go agent; that is a separate charge, not part of this change. See [/concepts/copilot-credits/](/concepts/copilot-credits/).

**Indirect costs.** Admin time to set the Copilot app's availability, and communication to users about what Copilot can and cannot see.

**Not yet published.** Nothing licence-specific to Copilot Chat in Teams chats, channels, calls and meetings in the government clouds.

## Scope

- **Clouds:** GCC, GCC High and DoD, as the roadmap record lists them. The Copilot service description shows Copilot in Teams chats, channels and meetings as not currently available in GCC High.
- **Platforms:** Android, desktop, iOS, Mac and web, per the roadmap record.
- **Users:** users with an eligible Microsoft 365 subscription for Copilot Chat; users with a Microsoft Copilot licence get Copilot in Teams grounded in work data.
- **Roles:** Teams Administrator or higher to manage app permission policies; Global Administrator for the Integrated Apps controls in the Microsoft 365 admin center. The AI Administrator role covers Copilot and AI administration without Global Administrator permissions.
- **Web grounding:** the service description says web grounding isn't enabled by default for government clouds.

## Governance guidance

### Before rollout
- Check the Copilot app's status on the Manage apps page of the Teams admin center and decide whether it stays allowed for the organisation.
- Review the app permission policies so that the Copilot app in Teams is allowed for the groups you intend and blocked for the rest.
- Confirm with your GCC High tenant whether the feature is present, given the service description lists it as not currently available there.

### At rollout
- Tell users that without a Copilot licence, Copilot Chat in Teams answers from public web data and the content they have open, not from their mailbox or files.
- Test, in a pilot group, whether blocking the Copilot app on the Manage apps page also removes Copilot from chats, channels and meetings.

### After rollout
- Revisit app permission policies as users gain or lose Microsoft Copilot licences, so the intended groups keep or lose access.
- Watch Copilot Chat adoption in the usage report described in [the Copilot Chat usage report briefing](/features/m365-copilot-m365-admin-center-usage-reports-copilot-chat-for-gcc-gcc-high-and-dod/).

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Copilot app, which provides Copilot Chat in Teams, is allowed or blocked for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">A single Copilot app is managed for all users, regardless of licence (Manage Copilot Chat).</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Allow or Block <a href="https://learn.microsoft.com/microsoftteams/manage-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app-id&gt; -IsBlocked &lt;Boolean&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users can use the Copilot app in Teams (app permission policies)</strong><br><small>User</small><br><small class="controls__note">Teams Administrator or higher. Deprecated in favour of app centric management; the cmdlet reference says to make policy changes in the Teams admin center.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Permission policies › policy › Edit › Microsoft apps › Block specific apps or copilot agents and allow all others <a href="https://learn.microsoft.com/microsoftteams/teams-app-permission-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsAppPermissionPolicy -Identity &lt;policy name&gt; -DefaultCatalogAppsType BlockedAppList -DefaultCatalogApps &lt;DefaultCatalogApp[]&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsapppermissionpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- Microsoft's Manage Copilot Chat page says Copilot Chat in Teams is managed through the Copilot app in the Teams admin center, with a single Copilot app for all users regardless of licence. To keep Copilot Chat in Teams to licensed users, the page says to allow it only for them and not to pin the Copilot app in app setup policies for unlicensed users ([pinning options](https://learn.microsoft.com/copilot/implement/pin-copilot-chat-navbar)).
- App permission policies are deprecated in favour of [app centric management](https://learn.microsoft.com/microsoftteams/app-centric-management), according to the Teams app management page; tenants moved to it set per-user access there instead. The PowerShell reference for Set-CsTeamsAppPermissionPolicy says not to use the cmdlet and to make policy changes in the Teams admin center.
- Blocking the Copilot app in Integrated Apps (Microsoft 365 admin center) is described differently on two Microsoft pages. The Manage Copilot Chat page says it blocks Copilot in the Microsoft Copilot app, Teams, Outlook and on the web. The Integrated Apps page says a block there applies to the Microsoft Copilot application and Outlook, and Teams continues to honour the Teams admin center setting. Use the Teams admin center rows for Teams.
- The Teams meeting policy **Copilot** setting is documented for participants with a Microsoft Copilot licence; Microsoft has not said whether it governs Copilot Chat in meetings for users without one. See [/features/microsoft-teams-enhanced-copilot-and-ai-controls-for-meetings/](/features/microsoft-teams-enhanced-copilot-and-ai-controls-for-meetings/).

## Open questions

- Does Copilot Chat arrive in chats, channels, calls and meetings for every user who already has the Copilot app allowed, or does it need an admin step? Watch Message center.
- Is the feature available in GCC High now, given the service description lists Copilot in Teams chats, channels and meetings as not currently available there?
- With web grounding off by default in government clouds, what does Copilot Chat answer from in a Teams chat for a user without a Copilot licence beyond the content they have open?
- Does the meeting policy Copilot setting, or the organiser's Copilot meeting option, apply to Copilot Chat in meetings for users without a Copilot licence? Watch the Manage Teams meeting transcription page.

<!-- rationale
risk: Medium. Copilot Chat users without a Copilot licence can work with the Teams content they have open, and the existing Copilot app controls in the Teams admin center cover who can use it.
cost: Low. Microsoft says Copilot Chat is available to users with an eligible Microsoft 365 subscription; the cost the sources show is admin time and user communication.
impact: High. It puts Copilot Chat into the Teams surfaces most users work in every day: chats, channels, calls and meetings, on desktop, web and mobile.
-->

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] What's changing: second paragraph / availability: The same change reached the worldwide cloud first. | Found: Searched: '"501107" "Worldwide" "Copilot Chat"'; 'Copilot Chat Teams chats channels GCC government automatic rollout default app availability'. Read April 7 release notes and returned excerpts; they name the expansion but not its cloud scope. | Fix: Replace 'The same change reached the worldwide cloud first:' with 'The Microsoft 365 Copilot release notes previously described this expansion:'; retain the April 7, 2026 attribution and roadmap 501107 reference.
- [unsupported, major] Why it matters; Risk assessment: Data exposure / behaviour: An unlicensed user can work with the specific chat, channel or meeting they have open so its conversation text feeds Copilot. | Found: Searched: 'Copilot Chat Teams meetings without license open content meeting policy Copilot unlicensed'; '"Copilot Chat" "Teams" "open" "meeting" "without"'. Overview supports open Teams content generally; meeting documentation describes licensed users, not this exact context. | Fix: Replace the specific chat/channel/meeting-content assertions with 'Microsoft's Copilot overview says Copilot Chat can use open content in Teams and Outlook.' Do not infer which meeting or conversation content is supplied automatically.
- [contradicted, blocker] Governance guidance: At rollout / behaviour: Without a Copilot licence, Copilot Chat in Teams answers from public web data and open content, not from the user's mailbox or files. | Found: To use organizational content with Copilot Chat: Copy and paste content, upload a file, or select a file when creating your prompt. | Fix: Replace the sentence with 'Tell users that Copilot Chat Basic does not automatically retrieve organisational data through Microsoft Graph; Microsoft's overview documents uploaded or selected content, open content in Teams and Outlook, and pay-as-you-go agents as ways to supply organisational context.' Do not categorically exclude files. | Source: https://learn.microsoft.com/copilot/plan/copilot-overview
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: second paragraph / behaviour: The Teams AI overview says responses in the Copilot Chat app without a Copilot licence are grounded only in public web data. | Found: Without a Microsoft Copilot license, Copilot’s responses are only grounded in public web data. | Fix: Attribute this explicitly: 'The Teams AI overview describes the Copilot Chat app's unlicensed responses as grounded only in public web data; the Copilot overview also documents open-content grounding in Teams and Outlook.' This preserves both cited descriptions without making the narrower one universal. | Source: https://learn.microsoft.com/microsoftteams/copilot-ai-agents-overview
- [supported, minor] controls[1].ui; rendered table / admin-path: Teams apps > Permission policies > policy > Edit > Microsoft apps > Block specific apps or copilot agents and allow all others reaches the blocking option. | Found: Select the policy by clicking to the left of the policy name, and then select Edit. ... Under Microsoft apps ... Block specific apps or copilot agents and allow all others ... search and choose the apps that you want to block, and then select Block. | Fix: Keep the supported path and append to controls[1].note: 'After selecting the blocking option, search for and choose the Copilot app, then select Block. Permission policies apply only where still available; migrated tenants use app centric management.' | Source: https://learn.microsoft.com/microsoftteams/teams-app-permission-policies
- [supported, minor] Governance guidance: After rollout / behaviour: The Copilot Chat usage report can be used to monitor adoption in government tenants. | Found: The Microsoft Copilot Chat usage report provides insights into active usage of Microsoft Copilot Chat. ... The report currently supports only users without a Microsoft Copilot license who interact with Copilot Chat in Teams | Fix: Remove the 'Watch Copilot Chat adoption' checklist step, which also resolves its missing controls row. The statement is supported by uncited reporting documentation, but removing this optional step avoids adding coverage during correction. | Source: https://learn.microsoft.com/microsoft-365/admin/activity-reports/microsoft-copilot-usage?view=o365-worldwide
- [contradicted, minor] Governance guidance: After rollout; controls / consistency: The checklist's Copilot Chat usage report has a corresponding controls row. | Found: Watch Copilot Chat adoption in the usage report ... Controls contains only the Copilot app allow/block row and app permission policies row. | Fix: The 'Watch Copilot Chat adoption' checklist step has no controls row. Remove that checklist step; do not add a row during this correction.
-->
