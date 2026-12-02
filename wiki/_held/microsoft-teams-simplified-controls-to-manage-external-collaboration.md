---
title: "Microsoft Teams: one overview page and preset modes for external collaboration settings"
slug: "microsoft-teams-simplified-controls-to-manage-external-collaboration"
roadmapId: 523211
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "The Teams admin center gains an External collaboration overview page where admins pick an Open or Controlled preset, or Custom, for org-wide external settings. Nothing changes until an admin applies a mode."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC"]
platforms: ["Web"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "on"
action: "review"
licensing:
  model: "unknown"
  notes: "Microsoft Learn names no licence for the overview page, only admin roles. Microsoft Entra documents that B2B direct connect needs a Microsoft Entra ID P1 licence in both tenants."
audiences: ["m365-admin","security"]
tags: ["teams","external-access","guest-access","cross-tenant","admin-center","entra-id","gcc"]
sources:
  - title: "Microsoft 365 Roadmap 523211"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=523211"
    kind: "roadmap"
  - title: "Unified external collab settings management"
    url: "https://learn.microsoft.com/microsoftteams/unified-external-collab-settings-management-experience"
    kind: "learn"
  - title: "IT Admins - Manage external meetings and chat with people and organizations using Microsoft identities"
    url: "https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat"
    kind: "learn"
  - title: "Set up B2B direct connect with an external organization"
    url: "https://learn.microsoft.com/entra/external-id/cross-tenant-access-settings-b2b-direct-connect"
    kind: "learn"
  - title: "B2B direct connect overview"
    url: "https://learn.microsoft.com/entra/external-id/b2b-direct-connect-overview"
    kind: "learn"
  - title: "Overview: Cross-tenant access with Microsoft Entra External ID"
    url: "https://learn.microsoft.com/entra/external-id/cross-tenant-access-overview"
    kind: "learn"
  - title: "Turn guest access in Microsoft Teams on or off"
    url: "https://learn.microsoft.com/microsoftteams/set-up-guests"
    kind: "learn"
  - title: "Default inbound B2B direct connect access for external organisations (shared channels) (Microsoft Graph)"
    url: "https://learn.microsoft.com/graph/api/crosstenantaccesspolicyconfigurationdefault-update?view=graph-rest-1.0"
    kind: "learn"
  - title: "Whether guests can access teams and channels in Teams (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsclientconfiguration"
    kind: "learn"
videos: []
related: ["guest-access","meeting-policy","microsoft-teams-external-domains-anomalies-report","microsoft-defender-for-office-365-admins-can-block-external-users-in-microsoft-teams-from"]
controls:
  - governs: "Which external collaboration mode (Open, Controlled or Custom) the Global org-wide settings follow"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "External collaboration > Overview > Change mode"
      docs: "https://learn.microsoft.com/microsoftteams/unified-external-collab-settings-management-experience"
    api: null
    note: "Teams Administrators can't change B2B direct connect or select Open mode; Global Administrator has full access. Custom policies are not changed."
  - governs: "Whether users can chat, call and meet with people in other Teams organisations, and which domains"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Users > External access > Teams and Skype for Business users in external organizations"
      docs: "https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat"
    api:
      kind: "powershell"
      call: "Set-CsTenantFederationConfiguration -AllowFederatedUsers $false"
      docs: "https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat"
    note: "Allow all external domains is the default in Teams. -AllowedDomains and -BlockedDomains set the domain lists."
  - governs: "Default inbound B2B direct connect access for external organisations (shared channels)"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > External Identities > Cross-tenant access settings > Default settings > Edit inbound defaults > B2B direct connect > External users and groups > Access status"
      docs: "https://learn.microsoft.com/entra/external-id/cross-tenant-access-settings-b2b-direct-connect"
    api:
      kind: "graph"
      call: "PATCH /v1.0/policies/crossTenantAccessPolicy/default"
      docs: "https://learn.microsoft.com/graph/api/crosstenantaccesspolicyconfigurationdefault-update?view=graph-rest-1.0"
    note: "The request body sets b2bDirectConnectInbound. At least Security Administrator. Organisation-specific settings take precedence over defaults."
  - governs: "Default outbound B2B direct connect access for your users (shared channels)"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > External Identities > Cross-tenant access settings > Default settings > Edit outbound defaults > B2B direct connect > Users and groups > Access status"
      docs: "https://learn.microsoft.com/entra/external-id/cross-tenant-access-settings-b2b-direct-connect"
    api:
      kind: "graph"
      call: "PATCH /v1.0/policies/crossTenantAccessPolicy/default"
      docs: "https://learn.microsoft.com/graph/api/crosstenantaccesspolicyconfigurationdefault-update?view=graph-rest-1.0"
    note: "The request body sets b2bDirectConnectOutbound. At least Security Administrator."
  - governs: "Whether guests can access teams and channels in Teams"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Users > Guest access > Guest access"
      docs: "https://learn.microsoft.com/microsoftteams/set-up-guests"
    api:
      kind: "powershell"
      call: "Set-CsTeamsClientConfiguration -AllowGuestUser $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsclientconfiguration"
    note: "Turning guest access off removes existing guests' access to their teams without removing them from the team."
confidence: "medium"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2026-03-17T23:00:24"
changes:
  - date: "2026-12-02"
    note: "New briefing: the External collaboration overview page, its Open, Controlled and Custom modes, and where each underlying setting can still be changed."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 63 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-02"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 63
  confirmed: 59
  unconfirmed: 1
  contradicted: 3
  attempts: 1
  hash: "c8906d3c2ca208a504d4b6c79bb20d13"
---

## What's changing

The Teams admin center has a new **Overview** page in its External collaboration section that shows the organisation's external collaboration mode and lets admins change it through a guided flow. Microsoft Learn says the section also holds the existing External access, B2B Guest Access and B2B Member Access pages, and that the guest and member access pages are not displayed for organisations using unified policies and settings management.

The guided flow offers three modes. **Open** allows chats, calls and meetings with all external domains and Teams personal accounts, and teams and channels collaboration through B2B collaboration and B2B direct connect. **Controlled** is described as aligning with current defaults for Microsoft 365 enterprise and education tenants: it allows chats, calls and meetings with all external domains but blocks collaboration in shared channels. **Custom** gives control over each setting, and admins can copy a preset's values as a starting point. Before the change is applied, the flow shows existing and new values side by side for confirmation, and shows an error if one or more settings could not be applied.

Microsoft Learn states that the new experience is enabled for all customers, and that the page reflects the tenant's current settings, including changes made through PowerShell, adjusting the displayed mode to match. Changes made here apply only to the Global org-wide policies and org-wide settings; custom policies assigned to users or groups are not changed.

The roadmap item is **Launched** (General Availability), with a target of February CY2026, on the web, for Worldwide (Standard Multi-Tenant) and GCC.

## Why it matters

This page writes to settings that today live in several places, including one outside Teams: B2B direct connect is a Microsoft Entra cross-tenant access setting, and Entra blocks it inbound and outbound by default. Picking **Open** allows B2B direct connect for all users and applications in both directions, which opens shared channels to any Microsoft Entra organisation that allows the same. A preset is a bundle, so an admin who chooses one to change a single setting also writes every other value in it.

If nobody acts, the page simply shows the current posture; no source says it changes a setting on arrival. The useful work is to read the page as an audit: a tenant whose Global meeting policy or external access settings have been tightened will show as Custom, and applying Controlled to "tidy up" would set values such as **Who can bypass the lobby** to Everyone and **Anonymous users can join a meeting** to On, as listed for both presets.

## Risk assessment

**Data exposure**
- Open mode sets B2B direct connect inbound and outbound to allowed for all users and applications. Shared channels can then include people from any external Microsoft Entra organisation that also allows it; organisation-specific cross-tenant settings take precedence over these defaults.
- Both presets list **Anonymous users can join a meeting** as On and **Participants can share content in external meeting hosted by** as Any Org, so applying a preset can loosen a tightened Global policy.

**Security & identity**
- Teams Administrators can view settings and change Teams-related configuration but cannot change B2B direct connect or select Open mode; the page says global admin role may be required. Keep Open-mode changes with Global Administrators.
- Changing the Entra defaults outside this page needs at least Security Administrator in the Microsoft Entra admin center.

**Autonomy & actions**
- No change: the page acts only when an admin confirms a mode.

**Change & support**
- Preset values for meetings (for example **Who can bypass the lobby**: Everyone) apply to the Global org-wide policy, which every user without a custom policy receives. Expect help-desk questions about lobby and anonymous join if a preset is applied without comparing values first.
- B2B guest access and member access pages are not displayed for organisations using unified policies and settings management, so admins may look for them in the wrong place.

## Cost and licensing

- **Licence:** the Learn page for the feature lists admin roles and names no licence. A licence specific to this page is not yet published.
- **Meter:** none is documented for the page.
- **Related licensing:** the Microsoft Entra cross-tenant access overview states that for B2B direct connect you need a Microsoft Entra ID P1 licence in both tenants, and that P1 is needed to apply access settings to specific users, groups or applications. That matters if Open mode or shared channels are in scope.
- **Indirect cost:** admin time to compare the current posture with each preset, and to communicate any change to meeting or shared-channel behaviour.

## Scope

- **Who uses it:** Teams admins. Global Administrators have full access to all external collaboration settings and modes; Teams Administrators can view settings and modify Teams-related configuration but cannot change B2B direct connect or select Open mode.
- **What it changes:** the Global org-wide policies and org-wide settings only; custom policies are not changed.
- **Clouds:** Worldwide (Standard Multi-Tenant) and GCC, per the roadmap record. Microsoft Learn's external access page says chats and meetings with unmanaged Teams accounts are not available in GCC, although the preset table lists communication with personal Teams accounts as On.
- **Platform:** Web (Teams admin center).
- **Status:** Launched, General Availability, target February CY2026.

## Governance guidance

### Before rollout
- Open Teams admin center > External collaboration > Overview and record the mode it shows for the tenant.
- Compare the current Global meeting policy values with the preset values Microsoft lists, especially **Who can bypass the lobby** and **Anonymous users can join a meeting**.
- Check the default B2B direct connect inbound and outbound settings in the Microsoft Entra admin center, and any organisation-specific entries that override them.
- Decide which role may change the mode; Open mode and B2B direct connect need a Global Administrator.

### At rollout
- Use the comparison screen to review every changed value before confirming a mode, and note any setting reported as not applied.
- Prefer Custom, copied from a preset, when only one or two values should change.
- Tell meeting organisers and help desk if lobby, anonymous join or shared-channel behaviour changes.

### After rollout
- Recheck the Overview page after PowerShell or Entra changes, since it adjusts the displayed mode to the live settings.
- Review guest access and external access settings on their own pages where finer control is needed than the presets give.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which external collaboration mode (Open, Controlled or Custom) the Global org-wide settings follow</strong><br><small>Tenant</small><br><small class="controls__note">Teams Administrators can't change B2B direct connect or select Open mode; Global Administrator has full access. Custom policies are not changed.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>External collaboration › Overview › Change mode <a href="https://learn.microsoft.com/microsoftteams/unified-external-collab-settings-management-experience" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users can chat, call and meet with people in other Teams organisations, and which domains</strong><br><small>Tenant</small><br><small class="controls__note">Allow all external domains is the default in Teams. -AllowedDomains and -BlockedDomains set the domain lists.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Users › External access › Teams and Skype for Business users in external organizations <a href="https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTenantFederationConfiguration -AllowFederatedUsers $false</code> <a href="https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Default inbound B2B direct connect access for external organisations (shared channels)</strong><br><small>Tenant</small><br><small class="controls__note">The request body sets b2bDirectConnectInbound. At least Security Administrator. Organisation-specific settings take precedence over defaults.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › External Identities › Cross-tenant access settings › Default settings › Edit inbound defaults › B2B direct connect › External users and groups › Access status <a href="https://learn.microsoft.com/entra/external-id/cross-tenant-access-settings-b2b-direct-connect" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/policies/crossTenantAccessPolicy/default</code> <a href="https://learn.microsoft.com/graph/api/crosstenantaccesspolicyconfigurationdefault-update?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Default outbound B2B direct connect access for your users (shared channels)</strong><br><small>Tenant</small><br><small class="controls__note">The request body sets b2bDirectConnectOutbound. At least Security Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › External Identities › Cross-tenant access settings › Default settings › Edit outbound defaults › B2B direct connect › Users and groups › Access status <a href="https://learn.microsoft.com/entra/external-id/cross-tenant-access-settings-b2b-direct-connect" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/policies/crossTenantAccessPolicy/default</code> <a href="https://learn.microsoft.com/graph/api/crosstenantaccesspolicyconfigurationdefault-update?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether guests can access teams and channels in Teams</strong><br><small>Tenant</small><br><small class="controls__note">Turning guest access off removes existing guests' access to their teams without removing them from the team.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Users › Guest access › Guest access <a href="https://learn.microsoft.com/microsoftteams/set-up-guests" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsClientConfiguration -AllowGuestUser $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsclientconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- The mode is a view over existing settings, not a separate setting: the rows below are where each part can still be changed directly. Microsoft Learn documents no PowerShell or Graph operation that sets the mode itself at the time of writing (December 2026).
- Navigation differs between pages: the feature page places External access and B2B Guest Access under the External collaboration section, while the external access and guest access pages still give **Users > External access** and **Users > Guest access**. Both are reported as Microsoft gives them.
- B2B direct connect needs both organisations to allow it; changing only your side does not open shared channels with a partner.
- Teams Administrators cannot change B2B direct connect from the Overview page; Entra cross-tenant settings need at least Security Administrator.

## Open questions

- Does applying Controlled or Open change organisation-specific cross-tenant access entries in Microsoft Entra, or only the default settings? Watch the feature's Learn page.
- Will Microsoft publish a PowerShell or Graph method to read or set the external collaboration mode? Watch the MicrosoftTeams module release notes.
- How does the Overview page represent users assigned custom external access or meeting policies, which the modes do not change?
- Will the External access and guest access pages be updated to the External collaboration navigation?

<!-- rationale
risk: Low. The page changes no setting on arrival. The exposure is in what an admin applies through it: both presets set values such as Who can bypass the lobby to Everyone in the Global org-wide policies, and Open allows B2B direct connect for all users.
cost: Low. The only cost the sources show is admin time to review the mode and its values. Microsoft publishes no licence for the page itself; B2B direct connect, which Open mode allows, needs Microsoft Entra ID P1 in both tenants.
impact: Low. Admins see the new page. Users notice only if an admin applies a mode whose values differ from the tenant's current settings.
-->

<!-- verifier-findings (2026-12-02, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] front matter: defaultState; summary; rationale: risk / consistency: The control's default state is on. | Found: defaultState: "on"; "Nothing changes until an admin applies a mode."; "The page changes no setting on arrival." | Fix: Set defaultState to admin-opt-in: the standard rates enforcement by a new control, not visibility of its administration page. The documented workflow reflects current settings and requires an administrator to select and confirm a configuration; keep the distinction that the page itself is enabled for all customers.
- [unsupported, major] Why it matters: second paragraph / behaviour: A tenant whose Global meeting policy or external access settings have been tightened will show as Custom. | Found: Searched: Teams unified external collaboration settings automatically default mode existing settings Custom tightened policies. Opened the unified external collab settings management page; it says the mode adjusts to active configuration but does not state this unconditional classification rule. | Fix: Replace 'a tenant whose Global meeting policy or external access settings have been tightened will show as Custom' with 'the displayed mode adjusts to the active configuration'. Keep the advice to compare current values before applying Controlled.
- [contradicted, blocker] Why it matters: first paragraph; Risk assessment: Data exposure / availability: Open permits shared channels with any Microsoft Entra organisation that also allows B2B direct connect. | Found: B2B direct connect isn't supported for collaboration with Microsoft Entra tenants in a different Microsoft cloud. | Fix: Replace 'any Microsoft Entra organisation that allows the same' and 'any external Microsoft Entra organisation that also allows it' with 'an external Microsoft Entra organisation in the same Microsoft cloud that also allows it'. Retain the qualification about organisation-specific overrides. | Source: https://learn.microsoft.com/entra/external-id/cross-tenant-access-overview
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Change & support / applicability: Users without an assigned custom meeting policy receive the Global meeting policy. | Found: Users get the global policy unless you create and assign a custom policy. | Fix: Add https://learn.microsoft.com/microsoftteams/meeting-policies-overview to sources for the statement about which users receive the Global meeting policy. | Source: https://learn.microsoft.com/microsoftteams/meeting-policies-overview
- [supported, minor] front matter: licensing.model / licensing: The licensing model for this new Teams administration option is unknown. | Found: Except for joining Teams meetings anonymously, each user in your organization must have a Teams license before they can use Teams. | Fix: Set licensing.model to included under the standard's product-level licensing rule. Add to licensing.notes: 'Teams users need a Teams licence, except for joining meetings anonymously; no licence specific to this Overview page is published.' Cite https://learn.microsoft.com/microsoftteams/user-access and retain the separate B2B direct connect P1 qualification. | Source: https://learn.microsoft.com/microsoftteams/user-access
- [supported, minor] controls[1].api / command: Set-CsTenantFederationConfiguration -AllowFederatedUsers $false disables federation with other Teams organisations. | Found: Administrators can use the Set-CsTenantFederationConfiguration cmdlet to enable and disable federation with other domains ... -AllowFederatedUsers ... Type: | Boolean | Fix: Add https://learn.microsoft.com/powershell/module/microsoftteams/set-cstenantfederationconfiguration to sources as the parameter and Boolean-value reference. The current docs link also documents the operation and parameter, so it need not be replaced. | Source: https://learn.microsoft.com/powershell/module/microsoftteams/set-cstenantfederationconfiguration?view=teams-ps
- [supported, minor] controls[2].ui / admin-path: The inbound default control is at Entra ID > External Identities > Cross-tenant access settings > Default settings > Edit inbound defaults > B2B direct connect > External users and groups > Access status. | Found: select the Default settings tab, and then under Inbound access settings, select Edit inbound defaults. ... Select the B2B direct connect tab ... Select External users and groups. ... Under Access status | Fix: Insert the documented heading: 'Entra ID > External Identities > Cross-tenant access settings > Default settings > Inbound access settings > Edit inbound defaults > B2B direct connect > External users and groups > Access status'. The omitted heading does not make the route unusable. | Source: https://learn.microsoft.com/entra/external-id/cross-tenant-access-settings-b2b-direct-connect
- [supported, minor] controls[3].ui / admin-path: The outbound default control is at Entra ID > External Identities > Cross-tenant access settings > Default settings > Edit outbound defaults > B2B direct connect > Users and groups > Access status. | Found: select the Default settings tab, and then under Outbound access settings, select Edit outbound defaults. ... Select the B2B direct connect tab. ... Select Users and groups. ... Under Access status | Fix: Insert the documented heading: 'Entra ID > External Identities > Cross-tenant access settings > Default settings > Outbound access settings > Edit outbound defaults > B2B direct connect > Users and groups > Access status'. The omitted heading does not make the route unusable. | Source: https://learn.microsoft.com/entra/external-id/cross-tenant-access-settings-b2b-direct-connect
- [contradicted, minor] Governance guidance: Before rollout, third bullet / consistency: The checklist asks readers to review organisation-specific cross-tenant entries, but the controls table covers only default inbound and outbound settings. | Found: "Check the default B2B direct connect inbound and outbound settings ... and any organisation-specific entries that override them." The corresponding rows govern "Default inbound" and "Default outbound" access only. | Fix: Remove 'and any organisation-specific entries that override them' from the Before rollout checklist bullet because that review has no corresponding control row. This finding does not request another row.
-->
