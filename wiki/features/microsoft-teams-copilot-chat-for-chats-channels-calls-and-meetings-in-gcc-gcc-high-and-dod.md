---
title: "Microsoft Teams: Copilot Chat in chats, channels, calls and meetings for GCC, GCC High and DoD"
slug: "microsoft-teams-copilot-chat-for-chats-channels-calls-and-meetings-in-gcc-gcc-high-and-dod"
roadmapId: 569214
topic: "m365-copilot"
products: ["Microsoft Teams","Microsoft Copilot (Microsoft 365)"]
summary: "Copilot Chat in Teams chats, channels, calls and meetings is listed as launched for the US Government clouds. Teams admins should decide who gets the Copilot app in Teams before users find it there."
status: "launched"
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
      path: "Teams apps > Permission policies > policy > Edit > Microsoft apps > Block specific apps or copilot agents and allow all others > app > Block"
      docs: "https://learn.microsoft.com/microsoftteams/teams-app-permission-policies"
    api:
      kind: "powershell"
      call: "Set-CsTeamsAppPermissionPolicy -Identity <policy name> -DefaultCatalogAppsType BlockedAppList -DefaultCatalogApps <DefaultCatalogApp[]>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsapppermissionpolicy"
    note: "Teams Administrator or higher. Deprecated in favour of app centric management; the cmdlet reference says to make policy changes in the Teams admin center."
confidence: "medium"
created: "2026-11-29"
updated: "2026-12-02"
roadmapModified: "2026-12-01T23:59:32"
changes:
  - date: "2026-11-29"
    note: "New briefing: Copilot Chat in Teams chats, channels, calls and meetings for GCC, GCC High and DoD, with the Teams admin center controls for the Copilot app."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 49 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected: the April 2026 release notes are no longer described as a worldwide-first release; open-content grounding is stated as the Copilot overview gives it; the user guidance on organisational data now follows the overview; removed the usage report checklist step."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 54 statements not yet confirmed"
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 50 statements not yet confirmed"
  - date: "2026-12-02"
    note: "Status updated to Launched, as the roadmap record now gives it; the app permission policy path now ends at choosing the app and selecting Block."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 49 statements confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 49 statements confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 50 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 55 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 53 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 50 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 50
  confirmed: 50
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "5786df789510bafb5c4d7cb30b0d6953"
---

## What's changing

Microsoft plans to make Copilot Chat available across Teams chats, channels, calls and meetings in GCC, GCC High and DoD, "helping users stay informed and catch up quickly", in the roadmap item's words. Microsoft Learn has no page for this government-cloud release, so what follows about its behaviour comes from the roadmap and from Microsoft's general Copilot Chat documentation.

The Microsoft 365 Copilot release notes previously described this expansion: the release notes for April 7, 2026 (roadmap 501107) say Copilot Chat "is now accessible across Teams chats, channels, calling, and meetings". Microsoft's Copilot overview says Copilot Chat (Basic) users, who have no Copilot licence, cannot use organisational data through Microsoft Graph, but can upload content with a prompt or "work with open content (Teams and Outlook)". The Teams AI overview describes the Copilot Chat app's unlicensed responses as grounded only in public web data; the Copilot overview also documents open-content grounding in Teams and Outlook.

The roadmap item is **Launched**, release phase General Availability, with a target of October CY2026, on Android, desktop, iOS, Mac and web. Microsoft has not stated whether it arrives on by default.

Sources disagree on GCC High: the roadmap lists it, while the Microsoft Copilot service description's availability table shows "Copilot in Teams (Chat, Channel, Meetings)" as "Not currently available" in GCC High and available in GCC and DoD.

## Why it matters

Teams is where government users hold their meetings and chat threads, and this change puts Copilot Chat inside those conversations rather than in a separate app. Microsoft's Copilot overview says Copilot Chat can use open content in Teams and Outlook. Expect questions about why Copilot sees some content but not other content, and why licensed and unlicensed colleagues get different answers.

Microsoft has not stated what happens on arrival. If your tenant already allows the Copilot app in Teams for everyone, plan on the assumption that these new entry points follow that setting, and decide now whether that is what you want for each group of users.

## Risk assessment

**Data exposure**
- Microsoft's Copilot overview says Copilot Chat can use open content in Teams and Outlook. No new access to Microsoft Graph comes with this: Microsoft's overview says Basic users can't use organisational data via Microsoft Graph.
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
- Tell users that Copilot Chat Basic does not automatically retrieve organisational data through Microsoft Graph; Microsoft's overview documents uploaded or selected content, open content in Teams and Outlook, and pay-as-you-go agents as ways to supply organisational context.
- Test, in a pilot group, whether blocking the Copilot app on the Manage apps page also removes Copilot from chats, channels and meetings.

### After rollout
- Revisit app permission policies as users gain or lose Microsoft Copilot licences, so the intended groups keep or lose access.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Copilot app, which provides Copilot Chat in Teams, is allowed or blocked for the organisation</strong><br><small>Tenant</small><br><small class="controls__note">A single Copilot app is managed for all users, regardless of licence (Manage Copilot Chat).</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Manage apps › app › Allow or Block <a href="https://learn.microsoft.com/microsoftteams/manage-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Update-M365TeamsApp -Id &lt;app-id&gt; -IsBlocked &lt;Boolean&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/update-m365teamsapp" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users can use the Copilot app in Teams (app permission policies)</strong><br><small>User</small><br><small class="controls__note">Teams Administrator or higher. Deprecated in favour of app centric management; the cmdlet reference says to make policy changes in the Teams admin center.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Teams apps › Permission policies › policy › Edit › Microsoft apps › Block specific apps or copilot agents and allow all others › app › Block <a href="https://learn.microsoft.com/microsoftteams/teams-app-permission-policies" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsAppPermissionPolicy -Identity &lt;policy name&gt; -DefaultCatalogAppsType BlockedAppList -DefaultCatalogApps &lt;DefaultCatalogApp[]&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsapppermissionpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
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

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Security & identity / behaviour: Users continue to use their existing Teams work or school sign-in rather than a new identity. | Found: If users already signed in to Windows or to other Office apps with their work or school account, when they start Teams they're taken straight to the app. There's no need for them to enter their credentials. | Fix: Add https://learn.microsoft.com/microsoftteams/sign-in-teams to sources for the existing Teams sign-in statement. | Source: https://learn.microsoft.com/microsoftteams/sign-in-teams
-->
