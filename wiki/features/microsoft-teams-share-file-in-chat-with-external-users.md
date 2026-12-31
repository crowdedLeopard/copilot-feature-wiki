---
title: "Microsoft Teams: share files and Loop components in chats with external users"
slug: "microsoft-teams-share-file-in-chat-with-external-users"
roadmapId: 492625
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Users can attach files and Loop components in 1:1, group and meeting chats with people from other organisations. File sharing is off until an admin enables it with PowerShell; Teams then grants chat participants access by default."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac","Web"]
targetDate: "November CY2025"
previewDate: null
risk: "medium"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "prepare"
licensing:
  model: "included"
  notes: "Comes with Teams: the Teams service description lists Chat in Teams Business and Enterprise plans. The feature page says sharing is supported when the sender uses Teams for Work and names no other licence."
audiences: ["m365-admin","security","compliance","end-user"]
tags: ["teams","external-access","sharing","onedrive","microsoft-loop","guest-access","entra-id","powershell"]
sources:
  - title: "Share Files and Loop components in external (federated) chats"
    url: "https://learn.microsoft.com/microsoftteams/share-files-loop-in-external-chats"
    kind: "learn"
  - title: "Set-CsTeamsFilesPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsfilespolicy"
    kind: "learn"
  - title: "Set-CsTeamsMessagingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy"
    kind: "learn"
  - title: "Manage sharing settings for SharePoint and OneDrive in Microsoft 365"
    url: "https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off"
    kind: "learn"
  - title: "Configure external collaboration settings for B2B in Microsoft Entra External ID"
    url: "https://learn.microsoft.com/entra/external-id/external-collaboration-settings-configure"
    kind: "learn"
  - title: "Update authorizationPolicy"
    url: "https://learn.microsoft.com/graph/api/authorizationpolicy-update"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Overview of Loop components in the Microsoft 365 ecosystem"
    url: "https://learn.microsoft.com/microsoft-365/loop/loop-components-teams"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 492625"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=492625"
    kind: "roadmap"
  - title: "How far OneDrive files can be shared outside the organisation (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    kind: "learn"
videos: []
related: ["guest-access","oversharing","sensitivity-labels","microsoft-defender-for-office-365-admins-can-block-external-users-in-microsoft-teams-from"]
controls:
  - governs: "Whether users can attach and upload files in external (federated) chats"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsFilesPolicy -Identity Global -FileSharingInChatsWithExternalUsers Enabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsfilespolicy"
    note: "Default value Disabled. Microsoft's page says this must be enabled using PowerShell; changes can take several hours to propagate."
  - governs: "Whether Teams automatically grants external chat participants access to shared files and Loop components"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsMessagingPolicy -Identity Global -AutoShareFilesInExternalChats Disabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy"
    note: "Public preview. Default value Enabled. Custom messaging policies are assigned to users with Grant-CsTeamsMessagingPolicy."
  - governs: "How far OneDrive files can be shared outside the organisation"
    scope: "tenant"
    ui:
      surface: "SharePoint admin center"
      path: "Policies > Sharing > External sharing"
      docs: "https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off"
    api:
      kind: "powershell"
      call: "Set-SPOTenant -OneDriveSharingCapability ExistingExternalUserSharingOnly"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant"
    note: "Existing control. Files shared in external chats are stored in the sender's OneDrive. Default ExternalUserAndGuestSharing. Cmdlet requires a SharePoint Online administrator."
  - governs: "Who in the organisation can invite guest users"
    scope: "tenant"
    ui:
      surface: "Microsoft Entra admin center"
      path: "Entra ID > External Identities > External collaboration settings > Guest invite settings"
      docs: "https://learn.microsoft.com/entra/external-id/external-collaboration-settings-configure"
    api:
      kind: "graph"
      call: "PATCH /v1.0/policies/authorizationPolicy"
      docs: "https://learn.microsoft.com/graph/api/authorizationpolicy-update"
    note: "Existing control. The request body sets allowInvitesFrom. Recipients access files as Entra B2B guests if allowed by policy."
confidence: "high"
created: "2026-12-02"
updated: "2026-12-02"
roadmapModified: "2026-03-27T22:15:31"
changes:
  - date: "2026-12-02"
    note: "New briefing: file and Loop sharing in external Teams chats, its PowerShell-only files and auto-share policies, and the OneDrive and Entra guest controls that bound it."
  - date: "2026-12-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 60 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 70 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 73 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 76 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 76
  confirmed: 76
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "bb55e0bac8ca8df54487f9ee93ad2739"
---

## What's changing

Teams users can share files and Loop components with people outside the organisation in 1:1, group and meeting chats that use external access (federation). Files are stored in the sender's OneDrive and shared according to Microsoft 365 sharing policies, and they carry an **External** label in the chat. External recipients open files in the browser and can request access if they need it.

The capability is off by default. Microsoft's page says administrators must explicitly enable it, and that this is done with PowerShell through the Teams files policy (`FileSharingInChatsWithExternalUsers`). While it is off, the attach (paperclip) option is hidden in external chats, but users can still paste links. Once it is on, a separate setting, **automatic sharing** (public preview on Learn), is on by default: when a file or Loop component is uploaded to the chat, Teams adds the permissions needed for everyone in the chat. Recipients get access as Microsoft Entra B2B guests if policy allows, and a guest object is created on demand if none exists. Pasted links are not shared automatically; they keep their existing permissions. Senders can still change or revoke access.

The roadmap item is **Launched**, targeted November CY2025, for General Availability and Targeted Release in the worldwide cloud on desktop, Mac and web. Learn still marks automatic sharing and guest-initiated sharing from the guest's home tenant as public preview, so those parts may change.

## Why it matters

This moves sharing with other organisations from deliberate link-sharing into the chat itself. With automatic sharing on, dropping a file into a chat with five people from a partner grants all five access and can add five guest accounts to your directory, without the sender opening a sharing dialog. The real limits are the ones you already have: the OneDrive external sharing level, the Microsoft Entra guest invite settings, domain restrictions and sensitivity labels, which Microsoft says continue to apply and are not overridden by the Teams setting.

If nobody acts, users cannot attach files in external chats, because the files policy defaults to Disabled. Teams' page also says Loop components continue to be shared automatically when file sharing is disabled, so check how Loop components behave in your external chats before assuming nothing reaches other organisations.

## Risk assessment

**Data exposure**
- Automatic sharing grants access to everyone in the external chat when a file or Loop component is uploaded; it is on by default once file sharing is enabled. Turn it off per messaging policy (`AutoShareFilesInExternalChats`) if senders should choose permissions themselves.
- Microsoft's page says Loop components continue to be shared automatically when file sharing in chats is disabled. The files policy alone may therefore not stop Loop content reaching external chat members.
- What a recipient can reach is still bounded by the OneDrive external sharing level and by domain restrictions and sensitivity labels, which Microsoft says continue to apply.

**Security & identity**
- Recipients access files as Microsoft Entra B2B guests, created on demand, so external chat partners can become guest accounts in your directory. Who may invite guests is set in Microsoft Entra external collaboration settings.
- Recipients may see a consent prompt and multifactor authentication, depending on tenant policy, and can remove their own guest presence at https://myapps.microsoft.com/.

**Autonomy & actions**
- No change: the feature acts only when a user shares a file or Loop component.

**Change & support**
- Policy changes can take several hours to propagate, so expect a lag between enabling the policy and users seeing the attach option.
- Non-federated users can access and upload files during a meeting but lose access after it, which may generate access requests.
- Senders on Teams Free cannot share files or Loop components from their OneDrive, though they can receive them.

## Cost and licensing

**Licence.** The Microsoft Teams service description lists Chat as available in Teams Business and Enterprise plans, and Teams is licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU. The feature page says file and Loop sharing is supported when the sender uses Teams for Work, and names no further licence.

**Meter.** Microsoft publishes no separate price or meter for sharing files in external chats.

**Indirect costs.** Shared files are stored in the sender's OneDrive, so they count against the OneDrive storage you already manage. Expect admin time to set the Teams files and messaging policies with PowerShell and to review guest invite settings, and help-desk time for access requests from recipients.

## Scope

- **Who:** users in external (federated) 1:1, group and meeting chats. Senders must use Teams for Work; Teams Free senders can receive but not share.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant) only.
- **Platforms:** Desktop, Mac and Web, per the roadmap record.
- **Release:** General Availability and Targeted Release, status Launched (target November CY2025).
- **Preview parts:** automatic sharing and guest-initiated sharing from the guest's home tenant are marked public preview on Learn.
- **Configuration:** Teams PowerShell for the files and messaging policies; the SharePoint admin center for OneDrive external sharing (cmdlet requires a SharePoint Online administrator); the Microsoft Entra admin center for guest invite settings.

## Governance guidance

### Before rollout
- Decide whether the organisation wants users to attach files in external chats, and record who approved it.
- Check the OneDrive external sharing level in the SharePoint admin center (Policies > Sharing), since it bounds what Teams can grant.
- Review the Microsoft Entra guest invite settings, because recipients get guest accounts created on demand.
- Decide whether automatic sharing should stay on; if senders should set permissions themselves, plan to set `AutoShareFilesInExternalChats` to Disabled.
- Test in a pilot how Loop components behave in an external chat while the files policy is still Disabled.

### At rollout
- Enable the files policy with `Set-CsTeamsFilesPolicy -FileSharingInChatsWithExternalUsers Enabled` and allow several hours for it to take effect.
- Set the messaging policy's automatic sharing value to match your decision.
- Tell users that files dropped into external chats are shared with everyone in the chat by default, and that pasted links keep their existing permissions.

### After rollout
- Watch the directory for new guest accounts created from Teams chats and review them with your guest lifecycle process.
- Track access requests and failed-access tickets from external recipients to tune the OneDrive sharing level.
- Recheck the Learn page for changes to automatic sharing as it leaves public preview.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can attach and upload files in external (federated) chats</strong><br><small>User</small><br><small class="controls__note">Default value Disabled. Microsoft's page says this must be enabled using PowerShell; changes can take several hours to propagate.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsFilesPolicy -Identity Global -FileSharingInChatsWithExternalUsers Enabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsfilespolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Teams automatically grants external chat participants access to shared files and Loop components</strong><br><small>User</small><br><small class="controls__note">Public preview. Default value Enabled. Custom messaging policies are assigned to users with Grant-CsTeamsMessagingPolicy.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMessagingPolicy -Identity Global -AutoShareFilesInExternalChats Disabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>How far OneDrive files can be shared outside the organisation</strong><br><small>Tenant</small><br><small class="controls__note">Existing control. Files shared in external chats are stored in the sender's OneDrive. Default ExternalUserAndGuestSharing. Cmdlet requires a SharePoint Online administrator.</small></td><td data-label="Admin UI"><strong>SharePoint admin center</strong><br>Policies › Sharing › External sharing <a href="https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-SPOTenant -OneDriveSharingCapability ExistingExternalUserSharingOnly</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Who in the organisation can invite guest users</strong><br><small>Tenant</small><br><small class="controls__note">Existing control. The request body sets allowInvitesFrom. Recipients access files as Entra B2B guests if allowed by policy.</small></td><td data-label="Admin UI"><strong>Microsoft Entra admin center</strong><br>Entra ID › External Identities › External collaboration settings › Guest invite settings <a href="https://learn.microsoft.com/entra/external-id/external-collaboration-settings-configure" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>PATCH /v1.0/policies/authorizationPolicy</code> <a href="https://learn.microsoft.com/graph/api/authorizationpolicy-update" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The two Teams settings work together: `FileSharingInChatsWithExternalUsers` in the Teams files policy decides whether users can attach files in external chats (default Disabled), and `AutoShareFilesInExternalChats` in the Teams messaging policy decides whether Teams grants chat participants access automatically (default Enabled). Microsoft's page says enabling automatic sharing has no effect when file sharing is disabled, except that Loop components continue to be shared automatically. Microsoft Learn documents no Teams admin center setting for either at the time of writing (December 2026); the page says file sharing in external chats must be enabled using PowerShell. Messaging policies can be assigned to users with `Grant-CsTeamsMessagingPolicy`.

The Teams settings do not override OneDrive and SharePoint sharing settings. The OneDrive level can be more restrictive than the SharePoint level but not more permissive. Guest invite settings in Microsoft Entra decide who can invite guests; the portal needs a role such as Global Administrator or External Identity Provider Administrator, and the Graph operation's least privileged role is Privileged Role Administrator. Loop components in Teams also have their own admin settings, described in [Admin policies for Loop components and Loop workspaces](https://learn.microsoft.com/microsoft-365/loop/loop-admin-configuration#settings-management-for-loop-functionality-in-teams).

## Open questions

- Can users share Loop components in external chats while the files policy is Disabled, and does setting `AutoShareFilesInExternalChats` to Disabled stop Loop components being shared automatically? Watch the Learn page.
- Which Microsoft Entra setting decides whether a guest object is created on demand for a chat recipient: the guest invite settings, the invite permission of the sending user, or both?
- Will the Teams files and messaging policy settings for external chats appear in the Teams admin center? Watch Message center.
- When will automatic sharing leave public preview, and will its default stay Enabled?

<!-- rationale
risk: Medium. File sharing in external chats is off until an admin enables it, but once on, Teams by default grants every chat participant access and creates Microsoft Entra B2B guest accounts on demand.
cost: Low. Chat is part of the Teams business and enterprise plans and no separate licence or meter is published for this; the costs are admin time and storage in senders' OneDrive.
impact: Low. Nobody sees the attach option in external chats until an admin enables the files policy; after that, users who chat with other organisations notice it.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] title; summary; What's changing; Scope / behaviour: The external-chat sharing experience supports Loop components. | Found: When enabled, users can share files and Loop components securely with external people while honoring Microsoft 365, SharePoint/OneDrive, and Entra ID policies. | Fix: After the first paragraph's scope sentence in What's changing, add: 'The feature-specific Teams page documents this external-sharing experience; the general Loop overview still says Loop components are disabled in most federated environments.' Cite https://learn.microsoft.com/microsoft-365/loop/loop-components-teams, which states 'Loop components are disabled in most federated environments.' | Source: https://learn.microsoft.com/microsoftteams/share-files-loop-in-external-chats
- [supported, minor] Risk assessment: Security & identity / behaviour: Recipients can remove their guest presence at https://myapps.microsoft.com/. | Found: External recipients can remove their guest presence at any time by navigating to https://myapps.microsoft.com/ . | Fix: Replace the removal clause with: 'The Teams feature page says recipients can remove their guest presence at https://myapps.microsoft.com/; the Entra configuration page says External user leave settings can prevent users leaving without admin assistance.' Cite https://learn.microsoft.com/entra/external-id/external-collaboration-settings-configure, which states 'Users can't leave your organization themselves' when that setting is No. | Source: https://learn.microsoft.com/microsoftteams/share-files-loop-in-external-chats
- [supported, minor] Cost and licensing: Indirect costs; rationale: cost / cost: Files stored in senders' OneDrive consume their managed OneDrive storage. | Found: When a user's OneDrive usage exceeds their licensed quota, their OneDrive enters a read-only state. In this state, users can't edit existing files or add new files in their OneDrive, but they can download or delete existing content. | Fix: Add https://learn.microsoft.com/sharepoint/site-storage-overquota-enforcement-faq to sources for the statement that files in the sender's OneDrive consume that user's storage. | Source: https://learn.microsoft.com/sharepoint/site-storage-overquota-enforcement-faq
- [supported, minor] controls[2].ui; rendered controls table; Governance guidance: Before rollout / admin-path: OneDrive external sharing is controlled in SharePoint admin center > Policies > Sharing > External sharing. | Found: In the SharePoint admin center, expand Policies, and then select Sharing. Under External sharing, set your sharing level for SharePoint and OneDrive. | Fix: Keep controls[2].ui unchanged. In the Before rollout checklist, expand '(Policies > Sharing)' to '(Policies > Sharing > External sharing)' so the shortened prose route also reaches the documented control. | Source: https://learn.microsoft.com/sharepoint/turn-external-sharing-on-or-off
-->
