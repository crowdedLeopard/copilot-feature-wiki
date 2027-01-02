---
title: "Microsoft Teams: open, edit and discuss shared pages inside Teams"
slug: "microsoft-teams-open-and-collaborate-on-pages-in-teams"
roadmapId: 580886
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Pages shared in Teams chats and channels will open in Teams by default, in the main window or a separate one, from late January 2027 (MC1593036). No new admin control is documented; inform users and check existing Loop settings."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop","Mac","Web"]
targetDate: "February CY2027"
previewDate: "January CY2027"
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's Loop requirements page lists a OneDrive or SharePoint licence for Loop components and the Loop with workspaces service plan for Loop workspaces. Which applies to opening a shared page in Teams is not yet published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","microsoft-loop","channels","cloud-policy","powershell","sharing","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 580886"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=580886"
    kind: "roadmap"
  - title: "MC1593036: Microsoft Teams: Pages (Loop) shared in chats and channels will open in Teams by default"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1593036"
    kind: "message-center"
  - title: "Manage pages and loop components in channels"
    url: "https://support.microsoft.com/en-us/teams/teams-channels/manage-pages-and-loop-components-in-channels"
    kind: "docs"
  - title: "Admin policies for Loop components and Loop workspaces"
    url: "https://learn.microsoft.com/microsoft-365/loop/loop-admin-configuration"
    kind: "learn"
  - title: "Requirements for Loop components and Loop workspaces"
    url: "https://learn.microsoft.com/microsoft-365/loop/loop-requirements"
    kind: "learn"
  - title: "Overview of Loop workspaces and Loop components permissions"
    url: "https://learn.microsoft.com/microsoft-365/loop/loop-permission"
    kind: "learn"
  - title: "Summary of governance, lifecycle, and compliance capabilities for Loop"
    url: "https://learn.microsoft.com/microsoft-365/loop/loop-compliance-summary"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "Set-SPOTenant"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    kind: "learn"
  - title: "Get-SPOTenant"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/get-spotenant"
    kind: "learn"
videos: []
related: ["cloud-policy","conditional-access","copilot-notebooks"]
controls:
  - governs: "Loop component creation and integration in Teams chats and channels"
    scope: "tenant"
    ui: null
    api:
      kind: "powershell"
      call: "Set-SPOTenant -IsLoopEnabled $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    note: "SharePoint Online administrator. Tenant-wide, can't be set per user. Microsoft has not said whether it governs opening shared pages in Teams."
  - governs: "Whether users can create Loop workspaces, including Teams channel workspaces"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Home > Org settings > Services > Loop > Loop workspaces"
      docs: "https://learn.microsoft.com/microsoft-365/loop/loop-admin-configuration"
    api: null
    note: "Office Apps Administrator, Security Administrator or Global Administrator. Configures Create Loop workspaces in Loop for all users; does not restrict access to existing workspaces."
  - governs: "Switch for opening shared pages inside Teams"
    scope: "tenant"
    ui: null
    api: null
    note: "No setting specific to this feature is documented at the time of writing (December 2026)."
confidence: "medium"
created: "2026-11-26"
updated: "2026-12-15"
roadmapModified: "2026-12-02T23:58:27"
changes:
  - date: "2026-11-26"
    note: "New briefing: shared pages open and can be edited inside Teams, with the existing Loop controls for Teams and workspaces."
  - date: "2026-11-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 55 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-26"
    note: "Corrected: editing in Teams makes changes easier for people with edit access, not anyone in the chat; completed the Loop workspaces admin path; cited the Loop storage and permissions pages."
  - date: "2026-11-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 67 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-26"
    note: "Corrected: Autonomy & actions now says the roadmap does not state what happens on arrival; completed the Cloud Policy group-scoping route; cited Get-SPOTenant; removed the firewall checklist item."
  - date: "2026-11-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 56 statements not yet confirmed"
  - date: "2026-12-01"
    note: "Corrected: noted that Loop page and component sharing can be edit or read-only; added the Cloud Policy Add Groups step; cited the Copilot Pages admin policies page; removed Targeted Release, which the roadmap record no longer lists."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 65 statements confirmed"
  - date: "2026-12-03"
    note: "General availability target moved from January to February CY2027; Loop controls, licensing and cloud availability re-checked against Microsoft Learn."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 58 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Added MC1593036: shared pages open in Teams by default, rolling out from late January 2027; completed the Cloud Policy group route; noted the Loop admin page's conflicting Teams channel setting; cited the Loop permissions, compliance and Get-SPOTenant pages."
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 72 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 75 statements not yet confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 75 statements not yet confirmed"
version: 6
verification:
  status: "verified-with-gaps"
  date: "2027-01-02"
  version: 6
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 75
  confirmed: 74
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "612051745131d74c357fef23ae94f98d"
---

## What's changing

Microsoft plans to let people open a page that has been shared in a Teams chat or channel inside Teams, edit it there and discuss it with colleagues. The roadmap item states that a page can be opened in the main Teams window or in a new window, whichever the user prefers. Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the description in the roadmap item and Microsoft's Message center notice.

The roadmap's more-information link is the support article on managing pages and Loop components in channels. It describes channel pages as Loop pages: a channel member adds one with **Add a tab** > **New page**, pages created through a channel are listed in that channel's **Shared** tab, and once a page is created "all users who have access to the channel will be able to see and contribute to it". The roadmap does not say whether Copilot Pages shared in Teams are included.

Microsoft's notice MC1593036 says that Pages (Loop) shared in Teams chats and channels will open in Teams by default, in the main Teams window or a separate window, replacing today's experience in which pages open in a browser. Users can continue to choose to open pages in a browser from the Teams view. The post sets no act-by date and recommends that administrators inform users who work with Pages (Loop) about the change.

The item is In development, with preview targeted for January CY2027 and general availability for February CY2027. MC1593036 says public preview rollout will begin in mid-January 2027 and is expected to complete by mid-January 2027; general availability for Worldwide, GCC and GCC High will begin in late January 2027 and is expected to complete by early February 2027, and for DoD will begin in late January 2027 and is expected to complete by mid-February 2027. The record lists the release phases General Availability and Preview, the platforms Desktop, Mac and Web, and the Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD clouds.

## Why it matters

This is a change to where people work on content they can already reach, not a new way to share it. The governance questions are the existing Loop ones: who can create pages and components, where they are stored, and who can edit them. Microsoft's Loop admin page says Loop components "are always shared as editable by others", even where the tenant's default link is view-only. However, Microsoft's [Loop permissions page](https://learn.microsoft.com/microsoft-365/loop/loop-permission) describes page and component sharing with options for edit or read-only access. Editing beside the conversation makes it easier for people with edit access to change shared content.

MC1593036 says shared pages will open in Teams by default, so the change reaches users without an administrator acting, and no source says existing permissions or storage change. The work is telling users and the help desk where pages will open, and confirming that the tenant's Loop settings are what it wants, bearing in mind that the Teams Loop switch applies to the whole tenant.

## Risk assessment

**Data exposure**
- No new data reach is described: the roadmap covers pages already shared into a chat or channel. The support article says everyone with access to a channel can see and contribute to its pages.
- Loop files are stored in OneDrive, SharePoint or SharePoint Embedded ([Loop admin policies](https://learn.microsoft.com/microsoft-365/loop/loop-admin-configuration)), and the support article locates channel page content in SharePoint for deletion, so existing SharePoint retention and sharing settings remain the controls ([Loop compliance summary](https://learn.microsoft.com/microsoft-365/loop/loop-compliance-summary), [Loop permissions](https://learn.microsoft.com/microsoft-365/loop/loop-permission)).

**Security & identity**
- No change described. The Loop admin page says its controls "don't restrict access to existing Loop files or workspaces" and points to Conditional Access policies to block access to existing Loop content.

**Autonomy & actions**
- The roadmap describes users opening and editing shared pages; it does not describe autonomous actions. MC1593036 says pages will open in Teams by default.

**Change & support**
- Users will find pages opening in Teams or a separate Teams window by default, with the option to open them in a browser from the Teams view (MC1593036); expect questions about where edits are saved and who can see them.
- The Teams Loop switch (`IsLoopEnabled`) applies to the entire tenant and can't be configured at the user level, so there is no documented per-group pilot for the Teams side.
- The roadmap lists GCC, GCC High and DoD, while the Loop requirements page lists Loop workspaces as not available in those clouds and Loop components in Teams as available.

## Cost and licensing

- **Licence:** Microsoft has published no licence specific to this feature. The [Loop requirements page](https://learn.microsoft.com/microsoft-365/loop/loop-requirements) lists a "OneDrive or SharePoint license" for Loop components and the "Loop with workspaces service plan" for Loop workspaces. Which of these covers opening a shared page in Teams is not yet published.
- **Meter:** none is documented for this feature at the time of writing (December 2026).
- **Indirect costs:** the [Loop admin policies page](https://learn.microsoft.com/microsoft-365/loop/loop-admin-configuration) states that Loop storage "counts against your organization's SharePoint quota". Expect admin time for user communication and help-desk briefing.

## Scope

- **Users:** people who receive a page in a Teams chat or channel (roadmap item); MC1593036 names users who access Pages (Loop) shared in Teams chats and channels.
- **Platforms:** Desktop, Mac and Web, as the record lists them. Mobile is not listed.
- **Clouds:** the record lists Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD. The Loop requirements page lists "Loop components in Teams (chat, channels, chat notes, meeting notes)" as available in the US government clouds and Loop workspaces as not available there.
- **Roles:** `Set-SPOTenant` must be run by a SharePoint Online administrator. The Loop setting in the Microsoft 365 admin center is changed as Office Apps Administrator, Security Administrator or Global Administrator.
- **Prerequisites:** the Loop requirements page asks for WebSocket traffic to `*.svc.ms` and `*.office.com` for real-time collaboration, and an Exchange Online mailbox for @mentions and workspace sharing.
- **Rollout:** preview targeted for January CY2027 and general availability for February CY2027. MC1593036 gives general availability rollout from late January 2027 to early February 2027 for Worldwide, GCC and GCC High, and to mid-February 2027 for DoD.

## Governance guidance

### Before rollout
- Check the tenant's Teams Loop state by running `Get-SPOTenant` as a SharePoint administrator and reading `IsLoopEnabled`.
- Confirm whether Loop workspace creation is allowed under Microsoft 365 admin center > Home > Org settings > Services > Loop > Loop workspaces.
- Brief the help desk that, per the roadmap, shared pages can be opened in the main Teams window or a new window.

### At rollout
- Inform users who work with Pages (Loop) that shared pages will open in Teams by default and can still be opened in a browser from the Teams view, as MC1593036 recommends.
- Test with a pilot user that a page shared in a chat, and one added through **Add a tab** > **New page** in a channel, open and edit in Teams on desktop, Mac and web.

### After rollout
- Recheck `IsLoopEnabled` in every region if the tenant has several, since Microsoft says Loop components must be disabled in all regions for consistent results.
- Gather help-desk questions about where page edits are stored and feed them into user guidance.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Loop component creation and integration in Teams chats and channels</strong><br><small>Tenant</small><br><small class="controls__note">SharePoint Online administrator. Tenant-wide, can't be set per user. Microsoft has not said whether it governs opening shared pages in Teams.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -IsLoopEnabled $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can create Loop workspaces, including Teams channel workspaces</strong><br><small>Tenant</small><br><small class="controls__note">Office Apps Administrator, Security Administrator or Global Administrator. Configures Create Loop workspaces in Loop for all users; does not restrict access to existing workspaces.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Home › Org settings › Services › Loop › Loop workspaces <a href="https://learn.microsoft.com/microsoft-365/loop/loop-admin-configuration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Switch for opening shared pages inside Teams</strong><br><small>Tenant</small><br><small class="controls__note">No setting specific to this feature is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin setting that governs opening shared pages inside Teams at the time of writing (December 2026); the other rows are the existing Loop controls. `IsLoopEnabled` "controls Loop component creation and integration in Microsoft Teams", applies to the entire tenant and can't be configured at the user level. For Teams creation and integration, the Loop admin page says "Teams only checks" this SharePoint property, while it lists Teams channel workspaces under the Cloud Policy setting **Create Loop workspaces in Loop**. The same Learn page is inconsistent: its At a glance table names `IsLoopEnabled` for chats and channels, but its Creation path view table names `IsCollabMeetingNotesFluidEnabled` for Teams channel creation.

The Loop admin page says these controls "don't restrict access to existing Loop files or workspaces"; it points to [Conditional Access policies](https://learn.microsoft.com/sharepoint/control-access-from-unmanaged-devices) for blocking access to existing Loop content. The admin centre checkbox configures **Create Loop workspaces in Loop** for all users; to scope it to groups, the same page uses Cloud Policy, and the [Cloud Policy overview](https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy) gives the route: config.office.com > **Customization** > **Policy Management** > **Create** > **Start with the basics** > **Choose the scope** > **Add Groups** > **Configure Settings** > **Create Loop workspaces in Loop**. Microsoft Learn documents no PowerShell or Graph operation for this Cloud Policy setting at the time of writing (December 2026).

## Open questions

- Will Microsoft add an admin setting to keep shared pages opening in the browser by default? MC1593036 recommends only that administrators inform users; watch the post, which Microsoft says it will update with new documentation.
- Does the feature cover Copilot Pages shared in chats and channels, which the Loop admin page says are governed by their own Cloud Policy setting, **Create and view Copilot Pages and Copilot Notebooks**?
- Does `Set-SPOTenant -IsLoopEnabled $false` stop pages opening in Teams, or only the creation of Loop components?
- Will GCC, GCC High and DoD tenants get this for workspace pages, given that the Loop requirements page lists Loop workspaces as not available in those clouds?
- Which licence covers opening and editing a workspace page in Teams: a OneDrive or SharePoint licence, or the Loop with workspaces service plan?

<!-- rationale
risk: Low. The roadmap describes opening and editing pages that have already been shared into a chat or channel, and no source says sharing, permissions or storage change.
cost: Low. Loop components need a OneDrive or SharePoint licence and no meter is documented for this feature; the known costs are user communication and Loop files counting against SharePoint storage quota.
impact: Medium. People who receive and work on pages in Teams chats and channels will find them opening in Teams by default; administrators see no new setting.
-->

<!-- verifier-findings (2027-01-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.notes; Cost and licensing; Open questions / licensing: The Loop requirements page lists the Loop with workspaces service plan for Loop workspaces. | Found: Loop workspaces license | Loop with workspaces service plan (see eligible licenses) | Fix: After this statement, add: "Microsoft's Loop access via Microsoft 365 subscriptions page instead says that, as of February 2026, anyone with access to the Loop app who meets its storage requirements can create Loop workspaces." Cite https://support.microsoft.com/office/loop-access-via-microsoft-365-subscriptions-92915461-4b14-49a4-9cd4-d1c259292afa and add it to sources. | Source: https://learn.microsoft.com/microsoft-365/loop/loop-requirements
- [supported, minor] Governance controls: Cloud Policy route / admin-path: The config.office.com route through Customization, Policy Management, Create, Start with the basics, Choose the scope, Add Groups and Configure Settings reaches Create Loop workspaces in Loop. | Found: Under Customization, select Policy Management. On the Policy configurations page, select Create. On the Start with the basics page, enter a name (required) and a description (optional), then select Next. | Fix: Replace the route with: config.office.com > Customization > Policy Management > Policy configurations > Create > Start with the basics > Choose the scope > Add Groups > Configure Settings > Create Loop workspaces in Loop. | Source: https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy
- [contradicted, minor] front matter: impact; rationale: impact / consistency: The medium impact rating agrees with the assessment scale for a change to default opening behaviour. | Found: impact: "medium"; rationale: "will find them opening in Teams by default". Assessment scale: "high: most users, or a change to default behaviour." | Fix: Set impact to high and replace its rationale with: "High. Shared Pages in Teams chats and channels will open in Teams by default instead of a browser (MC1593036)."
-->
