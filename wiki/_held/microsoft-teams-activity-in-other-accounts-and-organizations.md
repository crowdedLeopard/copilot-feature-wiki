---
title: "Microsoft Teams: see and open activity from other accounts and organisations without switching"
slug: "microsoft-teams-activity-in-other-accounts-and-organizations"
roadmapId: 534490
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams desktop users signed in to several tenants get a panel of missed activity from the others and can pin up to three tenants. No admin setting for the panel is documented, so admins should prepare users and the help desk."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "March CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Manage Teams licenses states that, except for joining meetings anonymously, each user must have a Teams licence to use Teams. No panel-specific licence or meter is published."
audiences: ["m365-admin","end-user","change-adoption","security"]
tags: ["teams","cross-tenant","notifications","guest-access","entra-id","user-experience","macos"]
sources:
  - title: "Microsoft 365 Roadmap 534490"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=534490"
    kind: "roadmap"
  - title: "Activity in other accounts and orgs (Preview)"
    url: "https://learn.microsoft.com/microsoftteams/activity-in-other-accounts-orgs"
    kind: "learn"
  - title: "Manage Teams licenses"
    url: "https://learn.microsoft.com/microsoftteams/user-access"
    kind: "learn"
  - title: "How different technologies affect Microsoft Teams sign-in"
    url: "https://learn.microsoft.com/microsoftteams/sign-in-teams"
    kind: "learn"
  - title: "Manage cross-tenant access settings for B2B collaboration"
    url: "https://learn.microsoft.com/entra/external-id/cross-tenant-access-settings-b2b-collaboration"
    kind: "learn"
  - title: "Set-CsTeamsNotificationAndFeedsPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsnotificationandfeedspolicy"
    kind: "docs"
  - title: "Whether your users can be invited to external organisations for B2B collaboration (outbound default) (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/crosstenantaccesspolicyconfigurationdefault-update"
    kind: "learn"
videos: []
related: ["microsoft-teams-account-switching-for-native-mac-controls-via-dock-and-menu-bar","guest-access"]
controls:
  - governs: "Whether the activity in other accounts and orgs panel is available to users"
    scope: "tenant"
    ui: null
    api: null
    note: "No admin setting for the panel is documented at the time of writing (December 2026)."
  - governs: "Which Microsoft Entra tenants Teams desktop accounts can sign in from"
    scope: "other"
    ui: null
    api:
      kind: "other"
      call: "RestrictTeamsSignInToAccountsFromTenantList (Windows registry value; macOS key in com.microsoft.teams)"
      docs: "https://learn.microsoft.com/microsoftteams/sign-in-teams"
    note: "Device policy set by GPO or MDM, not in an admin centre. Does not stop users switching to tenants where they are guests."
  - governs: "Whether your users can be invited to external organisations for B2B collaboration (outbound default)"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > External Identities > Cross-tenant access settings > Default settings > Outbound access settings > Edit outbound defaults > B2B collaboration > Users and groups > Access status > Allow access or Block access"
      docs: "https://learn.microsoft.com/entra/external-id/cross-tenant-access-settings-b2b-collaboration"
    api:
      kind: "graph"
      call: "PATCH /v1.0/policies/crossTenantAccessPolicy/default"
      docs: "https://learn.microsoft.com/graph/api/crosstenantaccesspolicyconfigurationdefault-update"
    note: "At least Security Administrator. The request body sets b2bCollaborationOutbound. Limits guest invitations elsewhere; it is not a setting for the panel."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-03-17T23:00:24"
changes:
  - date: "2026-12-07"
    note: "First briefing for this roadmap item: documents the panel from Learn, the preview-versus-roadmap difference, the Teams licence and today's nearest sign-in and B2B controls."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 48 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-07"
    note: "Corrected the default state to on (Learn shows the entry point for users signed in to several organisations), reworded the autonomy bullet to the user actions Learn documents, and completed the Entra outbound path."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 52 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-07"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 52
  confirmed: 50
  unconfirmed: 1
  contradicted: 1
  attempts: 2
  hash: "57c3b8aabaee2817d9d3c0dac466c1f7"
---

## What's changing

Teams desktop gains a panel that gathers missed activity from a user's other accounts and organisations, so the user can see and open it without switching the main window to that tenant. The roadmap item says users can triage notifications, reply to chats and pin tenants to the left rail.

Microsoft Learn documents the panel as **Activity in other accounts and orgs**. Its entry point icon appears in the Teams sidebar when a user is signed in to multiple accounts or organisations, with a badge counting new activity notifications from the other accounts. The panel groups notifications by tenant, and selecting one opens that chat or channel in a separate child window without switching tenants in the main app window. Each tenant has a switch button and a pin icon. Viewing notifications in the panel does not mark them as read, and only 10 notifications are shown per tenant, with an option to see all.

Users can pin up to three tenants to the left sidebar; pinned tenants keep their own unread badge, and their notifications no longer appear in the panel. Learn says guest accounts can be pinned only when the guest organisation and the account's home organisation are in the same cloud, and that this limit applies to pinning, not to the panel.

The roadmap record lists the item as Rolling out, release phase General Availability, with a target of March CY2026, platform Desktop and the Worldwide (Standard Multi-Tenant) cloud. The Learn page is titled as a preview and states that the feature is in Public Preview, so the two sources differ on stage.

## Why it matters

For a service owner, the panel brings another organisation's chats and channel activity into the main Teams window, beside your own tenant's work. That suits consultants, secondees and staff who are guests in partner tenants, and it changes what can appear on their screen at once: a child window from a partner tenant next to your own chats.

Learn documents the preview entry point appearing when a user is signed in to multiple accounts or organisations, and Learn documents no admin setting for it at the time of writing (December 2026). The controls that exist today work one level up: which tenants Teams desktop can sign in to, and whether your users can be invited as B2B guests elsewhere. Plan communication for multi-tenant users rather than a configuration change.

## Risk assessment

**Data exposure**

- The panel previews notifications from other tenants and opens them in a child window of the main Teams app, so a partner tenant's content can sit beside your own on one screen. Learn documents no admin setting that hides the panel at the time of writing (December 2026).

**Security & identity**

- The panel works from accounts the user has already signed in to. The device policy that restricts Teams desktop sign-in to listed Microsoft Entra tenants limits which accounts can be added, but Learn says it does not stop users being invited as guests in other tenants or switching to them.
- Outbound B2B collaboration settings in Microsoft Entra decide whether your users can be invited to external organisations for B2B collaboration. This bears on the guest accounts your users can hold, not on the panel itself.

**Autonomy & actions**

- Learn documents user-initiated actions: clicking a notification opens a child window, the switch button changes the main window's tenant, and the pin icon pins a tenant.

**Change & support**

- Counts stay until a user opens the item in the panel or in that tenant's Activity app, and pinned tenants drop out of the panel. Expect questions about badges that do not clear and activity that seems to be missing.
- Cross-cloud guest accounts cannot be pinned; expect questions from users whose guest organisation is in a different cloud from their home organisation.

## Cost and licensing

Manage Teams licenses states that, except for joining Teams meetings anonymously, each user in your organisation must have a Teams licence before they can use Teams. The panel is part of the Teams desktop app, and Microsoft publishes no panel-specific licence or meter: the Learn page for the panel names none.

The cost the sources show is indirect: admin time to brief multi-tenant users and the help desk. The roadmap record gives no pricing.

## Scope

- **Users:** Learn says the entry point appears when a user is signed in to multiple accounts or organisations, and that users without access to other organisations or accounts do not see the panel.
- **Platforms:** the roadmap record lists Desktop; Learn says the panel is available on Teams for desktop (Windows and MacOS) only.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant).
- **Licence:** a Teams licence, as for any use of Teams.
- **Rollout:** status Rolling out, target March CY2026. Microsoft has not described rollout mechanics. Learn documents the preview entry point appearing when a user is signed in to multiple accounts or organisations.

## Governance guidance

### Before rollout

- Identify users who work across tenants, such as consultants and staff who are guests in partner organisations, and tell them what the panel shows and that viewing an item does not mark it read.
- Decide whether Teams desktop on managed devices should sign in only to your own tenants, and if so deploy the RestrictTeamsSignInToAccountsFromTenantList policy by GPO or MDM.
- Review the outbound B2B collaboration defaults in Microsoft Entra cross-tenant access settings to confirm which users may be invited to external organisations.

### At rollout

- Test Teams desktop on Windows and macOS with an account signed in to two tenants, and confirm where a notification opens and how pinning behaves.
- Brief the help desk on the 10 notifications shown per tenant (with an option to see all), pinned tenants leaving the panel, and the cross-cloud pinning limit.

### After rollout

- Re-read the Learn page for the panel for a change from Public Preview or a new admin setting.
- Log help-desk tickets about badges and missing activity to see whether the panel needs more user guidance.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the activity in other accounts and orgs panel is available to users</strong><br><small>Tenant</small><br><small class="controls__note">No admin setting for the panel is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which Microsoft Entra tenants Teams desktop accounts can sign in from</strong><br><small class="controls__note">Device policy set by GPO or MDM, not in an admin centre. Does not stop users switching to tenants where they are guests.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>API</strong><br><code>RestrictTeamsSignInToAccountsFromTenantList (Windows registry value; macOS key in com.microsoft.teams)</code> <a href="https://learn.microsoft.com/microsoftteams/sign-in-teams" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether your users can be invited to external organisations for B2B collaboration (outbound default)</strong><br><small>Tenant</small><br><small class="controls__note">At least Security Administrator. The request body sets b2bCollaborationOutbound. Limits guest invitations elsewhere; it is not a setting for the panel.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › External Identities › Cross-tenant access settings › Default settings › Outbound access settings › Edit outbound defaults › B2B collaboration › Users and groups › Access status › Allow access or Block access <a href="https://learn.microsoft.com/entra/external-id/cross-tenant-access-settings-b2b-collaboration" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/policies/crossTenantAccessPolicy/default</code> <a href="https://learn.microsoft.com/graph/api/crosstenantaccesspolicyconfigurationdefault-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no Teams admin center setting, Teams PowerShell parameter or Graph setting that turns the panel on or off at the time of writing (December 2026); the Teams notifications and feeds policy has no parameter for it. The other two rows are today's nearest controls, not controls over the panel. The device sign-in policy is deployed through MDM or GPO, applies to all sign-ins including additional accounts, and does not stop users switching to tenants where they are guests. The Entra outbound setting needs at least the Security Administrator role and can be overridden per organisation on the **Organizational settings** tab.

## Open questions

- Will Teams admins get a policy to turn the panel off? Watch Message center and the Learn page for the panel.
- When the Learn page drops its Public Preview label, will it match the roadmap's General Availability status?
- Whose policies apply to a partner tenant's chat opened in the child window, for example for data loss prevention or retention? Watch the Learn page for the panel.
- Does replying to a chat, which the roadmap item mentions, happen in the child window or require switching tenants?

<!-- rationale
risk: Low. The panel shows activity from tenants a user is already signed in to; the roadmap item and Learn describe no new data source or automated action, though Learn documents no admin setting for the panel.
cost: Low. Each Teams user already needs a Teams licence; Microsoft publishes no panel-specific licence or meter, so the known cost is admin time to brief users and the help desk.
impact: Low. Learn says the panel appears only for users signed in to multiple accounts or organisations, so consultants and staff who work across tenants notice it; most users do not.
-->

<!-- verifier-findings (2026-12-07, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] front matter: defaultState; summary / default: The rolling-out change is on by default for desktop users signed in to several tenants. | Found: Searched: Teams activity other accounts orgs panel on by default general availability rollout 534490. Opened activity-in-other-accounts-orgs and public-preview-doc-updates: the former describes preview; the latter makes preview availability depend on Update policies. No GA default was stated. | Fix: Set defaultState to unknown. Replace the summary's first sentence with 'In Teams Public Preview, desktop users signed in to several tenants get a panel of missed activity and can pin up to three tenants.' Add 'Microsoft has not stated the general-availability default; Teams Public Preview availability is controlled by Teams Update policies' and cite https://learn.microsoft.com/microsoftteams/public-preview-doc-updates. Keep the documented preview entry-point behaviour, without treating it as proof of a general-availability default.
- [contradicted, blocker] Scope: Rollout / absence: Microsoft has not described rollout mechanics. | Found: Public preview is enabled on a per-user basis, and the option to turn on Public preview is controlled in an admin policy. Update policies are used to manage Teams and Office Preview users who see pre-release or preview features in the Teams app. | Fix: Replace 'Microsoft has not described rollout mechanics' with 'Microsoft has not published a panel-specific rollout schedule; the documented Public Preview is available according to Teams Update policies.' Cite https://learn.microsoft.com/microsoftteams/public-preview-doc-updates. Do not imply that these preview mechanics establish the roadmap's general-availability default. | Source: https://learn.microsoft.com/microsoftteams/public-preview-doc-updates
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].note; Governance controls / role: The Entra outbound setting requires at least Security Administrator. | Found: Sign in to the Microsoft Entra admin center as at least a Security Administrator. | Fix: Replace the row's role note and the matching prose with 'The admin-centre procedure requires at least Security Administrator; the documented delegated Graph operation also supports Teams Administrator.' The cited Graph reference https://learn.microsoft.com/graph/api/crosstenantaccesspolicyconfigurationdefault-update lists both roles, so distinguish the two surfaces. | Source: https://learn.microsoft.com/entra/external-id/cross-tenant-access-settings-b2b-collaboration
-->
