---
title: "Microsoft Teams: trust indicator badges label external, guest and unverified people"
slug: "microsoft-teams-update-user-labels-to-show-familiarity-with-external-users"
roadmapId: 515169
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams shows a badge next to everyone outside the organisation (External-Familiar, External-Unfamiliar, Guest, Unverified, Email Verified). No admin switch is documented; prepare users and the service desk."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "high"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Part of Microsoft Teams, which the Teams service description says is licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU. The Trust Indicators page names no licence or add-on for the badges."
audiences: ["m365-admin","security","change-adoption"]
tags: ["teams","external-access","guest-access","cross-tenant","user-experience"]
sources:
  - title: "Representation of users outside your organization"
    url: "https://learn.microsoft.com/microsoftteams/trust-indicators"
    kind: "learn"
  - title: "IT Admins - Manage external meetings and chat with people and organizations using Microsoft identities"
    url: "https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat"
    kind: "learn"
  - title: "Set-CsTenantFederationConfiguration"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-cstenantfederationconfiguration"
    kind: "learn"
  - title: "Manage multitenant org settings"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/manage-multitenant-org-settings"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 515169"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=515169"
    kind: "roadmap"
videos: []
related: ["guest-access","microsoft-teams-report-external-users-for-security-concerns-in-teams","microsoft-defender-for-office-365-admins-can-block-external-users-in-microsoft-teams-from","microsoft-teams-external-domains-anomalies-report","microsoft-teams-share-file-in-chat-with-external-users"]
controls:
  - governs: "Whether Trust Indicator badges and the compose-box banner are shown"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for the badges at the time of writing (December 2026)."
  - governs: "Which external organisations are trusted, and so shown as External-Familiar"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Users > External access > Teams and Skype for Business users in external organizations > Allow only specific external domains > Add external domains"
      docs: "https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat"
    api:
      kind: "powershell"
      call: "Set-CsTenantFederationConfiguration -AllowedDomainsAsAList @{Add=$list}"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-cstenantfederationconfiguration"
    note: "Once allowed domains are specified, all other domains are blocked for chat and meetings. The default is Allow all external domains."
  - governs: "Label shown beside users from other tenants in a multitenant organisation"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Org settings > Organization profile > Multitenant collaboration > Manage settings > Tenant label"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/manage-multitenant-org-settings"
    api: null
    note: "Only MTO owners can manage the labels. Options: No label, the multitenant organization name, or Custom per tenant."
confidence: "medium"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2026-02-11T00:15:04"
changes:
  - date: "2026-12-02"
    note: "New briefing: Trust Indicator badge types, how the external access allow list decides who is External-Familiar, and the MTO tenant label."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 50 statements contradicted, 5 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-02"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 50
  confirmed: 41
  unconfirmed: 5
  contradicted: 4
  attempts: 1
  hash: "56ed5d573f459aaa088351b036174fad"
---

## What's changing

Microsoft Teams now puts a Trust Indicator, a badge or icon, next to the name of anyone outside your organisation, so users can tell at a glance who they are talking to. Microsoft's Trust Indicators page says only people outside the organisation have one (multitenant organisation users are the exception), internal colleagues have no badge, and the badges appear wherever names appear: chat messages, participant lists, calls, search results, notifications, the activity list and profile cards.

The page documents these badge types, each with a tooltip:

- **External-Familiar**: someone from an external organisation your organisation trusts (its domain is on your external access allow list), a member of a shared channel with your organisation, someone from an organisation with a cross-cloud trust arrangement, a phone number the user saved as a contact, or someone using an Azure Communication Services application your organisation trusts.
- **External-Unfamiliar**: someone from an organisation not on your allow list, including every external organisation when your tenant allows communication with all external domains; also unmanaged (personal) accounts, phone numbers not in contacts and email-based users not on Teams.
- **Guest**: a Microsoft Entra B2B guest in your organisation.
- **Unverified**: someone who joins a meeting anonymously without signing in or verifying an email address.
- **Email Verified**: an external participant who verified an email address, for example with a one-time passcode, before joining a meeting.
- **Group indicator**: on group and meeting chats that include any of the external types above.

Multitenant organisation (MTO) users get no label by default unless an administrator sets one. Teams also adds an alert banner by the message compose box in any chat, meeting or channel that includes external participants.

The roadmap item is **Rolling out**, General Availability, with a target of February CY2026, for the Worldwide (Standard Multi-Tenant) cloud on Android, Desktop, iOS and Mac. No Message Center post was supplied with this item.

## Why it matters

The badges arrive for users without an administrator doing anything, and what they say depends on how external access is configured. In a tenant left on Teams' default of allowing all external domains, people from every external organisation that is not on an allow list carry the External-Unfamiliar badge with the tooltip "This person’s org hasn't yet been added to your org's trusted list." Expect users to ask why a long-standing supplier is "unfamiliar", and expect requests to have partners marked as trusted.

The lever for that is a real trade-off: putting domains on the organisation's allow list makes those partners External-Familiar, but Microsoft's external access page says that once you specify allowed domains, all other domains are blocked. Treat the badges as a reason to review the external access model deliberately, not as a reason to switch to an allow list in a hurry. The Unverified and Email Verified badges give meeting organisers a visible cue about anonymous joiners, which is useful in sensitive meetings.

## Risk assessment

**Data exposure**
- No change in access: the badges label people users can already reach. The compose-box banner is a reminder at the moment a message is written to a chat, meeting or channel with external participants.

**Security & identity**
- The badge reflects tenant configuration, not the person: External-Familiar means the person's organisation is on the allow list, in a shared channel with you or in a cross-cloud trust arrangement, not that the individual is vetted. Brief users that a familiar badge does not replace judgement about what to share.
- In a multitenant organisation, colleagues from sister tenants carry no label until MTO owners set a tenant label, so users cannot tell them apart from internal colleagues in Teams.

**Autonomy & actions**
- No change: the feature labels people and takes no action of its own.

**Change & support**
- Most external contacts in a default tenant will show as External-Unfamiliar, which is likely to generate service desk questions and requests to trust partner domains.
- Microsoft Learn documents no setting to hide the badges or the banner at the time of writing (December 2026), so the service desk cannot switch them off for a complaining user.

## Cost and licensing

- **Licence:** the Trust Indicators page names no licence or add-on. The badges are part of the Teams client, and the [Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) says Microsoft Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU.
- **Meter:** Microsoft documents no meter or charge for the badges.
- **Indirect costs:** user communication, service desk briefing, and administrator time if partner domains are reviewed for the allow list.

## Scope

- **Who sees it:** Teams users who interact with people outside the organisation, in chats, meetings, calls, channels, search and profile cards.
- **Who is labelled:** external organisation users, unmanaged accounts, guests, anonymous and email-verified meeting participants, phone numbers and email-based users; MTO users only once a tenant label is set.
- **Clouds:** the roadmap item lists Worldwide (Standard Multi-Tenant) only.
- **Platforms:** the roadmap item lists Android, Desktop, iOS and Mac.
- **Roles:** the Trust Indicators page names no role. For the MTO tenant label, the multitenant organisation settings page says only MTO owners can manage the labels, and its procedure signs in as a global administrator.

## Governance guidance

### Before rollout
- Check which option is chosen for **Teams and Skype for Business users in external organizations** under Users > External access in the Teams admin center, so you know whether partners will show as External-Familiar or External-Unfamiliar.
- Decide with the security team whether any partner domains belong on an allow list, remembering that an allow list blocks every domain not on it.
- Brief the service desk on the badge types and their tooltips, using the Trust Indicators page.
- Ask MTO owners, if your tenant is in a multitenant organisation, whether to set a **Tenant label** so sister-tenant colleagues are distinguishable.

### At rollout
- Tell users what External-Unfamiliar, Guest, Unverified and Email Verified mean, and that the compose-box banner marks conversations with outsiders.
- Ask organisers of sensitive meetings to check the participant list for Unverified badges before discussing confidential material.

### After rollout
- Track service desk tickets about partners shown as External-Unfamiliar and route domain requests through the external access decision above.
- Recheck the Trust Indicators page for any administrator setting for the badges or banner.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Trust Indicator badges and the compose-box banner are shown</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for the badges at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which external organisations are trusted, and so shown as External-Familiar</strong><br><small>Tenant</small><br><small class="controls__note">Once allowed domains are specified, all other domains are blocked for chat and meetings. The default is Allow all external domains.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Users › External access › Teams and Skype for Business users in external organizations › Allow only specific external domains › Add external domains <a href="https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTenantFederationConfiguration -AllowedDomainsAsAList @{Add=$list}</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-cstenantfederationconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Label shown beside users from other tenants in a multitenant organisation</strong><br><small>Tenant</small><br><small class="controls__note">Only MTO owners can manage the labels. Options: No label, the multitenant organization name, or Custom per tenant.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Org settings › Organization profile › Multitenant collaboration › Manage settings › Tenant label <a href="https://learn.microsoft.com/microsoft-365/enterprise/manage-multitenant-org-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

No control is documented for the badges themselves; the rows below govern what the badges say. The organisation-level allow list decides who is External-Familiar, but it also decides who users can communicate with at all, so changing it to alter a badge changes external access for the whole tenant. The cmdlet reference says AllowFederatedUsers must be set to True for the AllowedDomains list to take effect. Whether domains allowed in a per-user external access policy also make users External-Familiar is not stated on the Trust Indicators page, which links only to the organisation settings. The MTO tenant label is managed by MTO owners in the Microsoft 365 admin center.

## Open questions

- Will Microsoft add a tenant or policy setting to hide Trust Indicators or the compose-box banner? Watch the Trust Indicators page and Message center.
- Do domains allowed in a per-user external access policy (granular domains) make those users External-Familiar, or only the organisation-level allow list?
- Will the badges reach the GCC, GCC High and DoD clouds, which the roadmap item does not list?
- Do the badges appear in the Teams web client, which the roadmap item's platform list does not include?

<!-- rationale
risk: Low. The badges are visual labels on people Teams already lets users chat and meet with; Microsoft describes them as a way to avoid oversharing, and nothing on the page changes who can communicate.
cost: Low. The badges come with the Teams client and Microsoft documents no add-on or meter for them; the cost is communication and service desk time.
impact: High. Every user who chats, calls or meets with people outside the organisation sees the badges and the banner above the compose box.
-->

<!-- verifier-findings (2026-12-02, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] summary; What's changing, opening sentence / behaviour: Teams shows a badge next to everyone outside the organisation. | Found: Only people outside your organization, except multitenant organization (MTO) users, have a Trust Indicator. Internal colleagues have no badge. | Fix: Replace 'everyone outside the organisation' in the summary with 'people outside the organisation, except MTO users without an administrator-set label'. In the opening sentence, replace 'anyone outside your organisation' with 'people outside your organisation, except MTO users without an administrator-set label'. This agrees with the exception already explained in the body. | Source: https://learn.microsoft.com/microsoftteams/trust-indicators
- [contradicted, blocker] What's changing: External-Familiar; controls[1].governs; Why it matters; Risk assessment / applicability: Being from a domain on the organisation's external access allow list makes a person External-Familiar. | Found: Part of an external organization that your organization trusts. ... Note: For cross-cloud tenants, this label appears only if you have a cross-cloud trust arrangement with that tenant. | Fix: Add the qualification 'For cross-cloud tenants, External-Familiar appears only if there is also a cross-cloud trust arrangement with that tenant' to the External-Familiar explanation and controls[1].note. Qualify the categorical allow-list statements in Why it matters and Risk assessment with the same cross-cloud condition. Source: https://learn.microsoft.com/microsoftteams/trust-indicators. | Source: https://learn.microsoft.com/microsoftteams/trust-indicators
- [contradicted, blocker] What's changing: External-Familiar; Risk assessment: Security & identity / behaviour: A member of a shared channel with the organisation is External-Familiar without a context qualification. | Found: If you have B2B direct connect with an organization for Shared Channels but they're not part of your organization's allow list, you will see them as External-Unfamiliar outside of Shared Channels. | Fix: After the shared-channel case in What's changing, add: 'For cross-cloud tenants this requires a cross-cloud trust arrangement. If the organisation has B2B direct connect for shared channels but is not on your allow list, its users appear External-Unfamiliar outside shared channels.' Replace 'in a shared channel with you' in Risk assessment with 'interacting within a shared channel with you, subject to the cross-cloud trust requirement'. Source: https://learn.microsoft.com/microsoftteams/trust-indicators. | Source: https://learn.microsoft.com/microsoftteams/trust-indicators
- [unsupported, major] What's changing: Group indicator / behaviour: The group indicator appears when any previously listed type, including Guest, is present. | Found: Searched: Teams "Group Indicator" "Guest" trust indicators. Opened Representation of users outside your organization: its group-indicator table names External-Familiar, External-Unfamiliar, Unverified and Email Verified, but does not state the Guest trigger. | Fix: Replace the bullet with '**Group indicator**: on group and meeting chats containing External-Familiar, External-Unfamiliar, Unverified or Email Verified participants.' This matches the explicit trigger list at https://learn.microsoft.com/microsoftteams/trust-indicators without inferring an additional Guest trigger.
- [unsupported, blocker] Risk assessment: Change & support / absence: The service desk cannot switch the badges or banner off for a user. | Found: Searched: Teams Trust Indicators disable hide badges banner admin setting PowerShell policy; "Trust Indicators" "disable". Opened Trust Indicators and Set-CsTeamsClientConfiguration. No passage states that switching them off is impossible. | Fix: Delete ', so the service desk cannot switch them off for a complaining user'. Retain the preceding, narrower statement that Microsoft Learn documents no setting at the time of writing.
- [contradicted, blocker] controls[1].note; Why it matters; Governance guidance; Governance controls / applicability: The organisation-level allow list blocks all other domains for chat and meetings and decides who users throughout the tenant can communicate with at all. | Found: Custom policy assigned to user: The value for Allow or block external domains setting in the custom policy takes precedence over organization settings. People from blocked domains can still join meetings anonymously if anonymous access is allowed. | Fix: Replace the categorical blocking statements in controls[1].note, Why it matters, Before rollout and Governance controls with: 'For users inheriting organisation settings, the allow list restricts external access to listed domains. Custom domain policies take precedence over organisation settings, and people from blocked domains can still join meetings anonymously if anonymous access is allowed.' In Governance controls remove 'at all' and 'for the whole tenant'; say 'changing the organisation allow list can change external access for users inheriting it'. Source: https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat. | Source: https://learn.microsoft.com/microsoftteams/trusted-organizations-external-meetings-chat
- [unsupported, major] Risk assessment: Security & identity / behaviour: Without an MTO tenant label, users cannot tell sister-tenant colleagues apart from internal colleagues in Teams. | Found: Searched: Teams Trust Indicators badges change access permissions autonomous actions MTO users distinguish no label. Opened Trust Indicators and Manage multitenant org settings; neither says that lacking the optional label removes every other way of distinguishing users. | Fix: Replace 'so users cannot tell them apart from internal colleagues in Teams' with 'so this optional label does not distinguish them from internal colleagues'. Keep the supported statement that MTO users have no label by default.
- [unsupported, major] Risk assessment: Data exposure; rationale: risk / behaviour: The feature makes no change to access and labels only people users can already reach. | Found: Searched: Teams Trust Indicators badges change access permissions autonomous actions MTO users distinguish no label. Opened Trust Indicators and the external-access documentation. Microsoft describes visual labels, but does not explicitly state that access is unchanged. | Fix: Replace 'No change in access: the badges label people users can already reach' with 'Microsoft describes the badges as visual labels next to people’s names'. Replace the risk rationale with 'Low. Microsoft describes the badges as visual identity cues intended to help users avoid oversharing.' This preserves the risk judgement without asserting an undocumented absence of access changes.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The feature takes no action of its own. | Found: Searched: Teams Trust Indicators badges change access permissions autonomous actions MTO users distinguish no label. Opened Trust Indicators; the page describes badges and a reminder banner, but does not state this exhaustive absence of other actions. | Fix: Replace 'No change: the feature labels people and takes no action of its own' with 'Microsoft describes visual badges and a compose-box reminder banner'.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].ui; Governance controls table / admin-path: The MTO label path ends at Microsoft 365 admin center > Settings > Org settings > Organization profile > Multitenant collaboration > Manage settings > Tenant label. | Found: Expand Settings and select Org settings. On the Organization profile tab, select Multitenant collaboration. Select Manage settings. Select Edit under Tenant label. | Fix: Complete controls[2].ui.path and the corresponding rendered path as 'Settings > Org settings > Organization profile > Multitenant collaboration > Manage settings > Tenant label > Edit'. The printed path reaches the right page but stops before opening the control. | Source: https://learn.microsoft.com/microsoft-365/enterprise/manage-multitenant-org-settings
-->
