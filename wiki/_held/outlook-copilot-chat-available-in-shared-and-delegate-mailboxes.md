---
title: "Outlook: Copilot Chat in shared and delegate mailboxes in classic Outlook desktop (Worldwide and US Government clouds)"
slug: "outlook-copilot-chat-available-in-shared-and-delegate-mailboxes"
roadmapId: 573698
topic: "modern-work"
products: ["Outlook"]
summary: "Users with Full Access or folder permissions on a shared or delegate mailbox can open Copilot Chat from that mailbox in classic Outlook desktop. Rolling out now; review who holds Full Access before it reaches them."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop"]
targetDate: "November CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "included"
  notes: "Microsoft Copilot Chat is available to users with an eligible Microsoft 365 subscription; a Microsoft Copilot licence is required only for licensed Copilot capabilities. Microsoft has not published whether Copilot Chat in a shared or delegate mailbox needs that licence."
audiences: ["m365-admin","service-owner","security","end-user"]
tags: ["outlook","copilot-chat","shared-mailboxes","delegation","exchange","app-management","auditing","gcc","gcc-high","dod"]
sources:
  - title: "Outlook: Copilot Chat available in shared and delegate mailboxes"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=573698"
    kind: "roadmap"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Manage Copilot Chat"
    url: "https://learn.microsoft.com/copilot/manage/manage-copilot-chat"
    kind: "learn"
  - title: "Microsoft Copilot reporting options for admins"
    url: "https://learn.microsoft.com/copilot/manage/copilot-admin-reports"
    kind: "learn"
  - title: "Remove-MailboxFolderPermission"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/remove-mailboxfolderpermission?view=exchange-ps"
    kind: "learn"
  - title: "copilotPackage: block"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    kind: "learn"
  - title: "Whether the Copilot app (Copilot Chat in Outlook and the Microsoft Copilot app) is blocked for the whole organisation (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    kind: "learn"
  - title: "Which delegates hold Full Access on a mailbox, and so can use Copilot Chat on its content (Exchange admin center)"
    url: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients"
    kind: "learn"
  - title: "Audit search for Copilot interactions, Outlook included (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/audit-copilot"
    kind: "learn"
  - title: "Audit search for Copilot interactions, Outlook included (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps"
    kind: "learn"
videos: []
related: ["m365-copilot-access-copilot-chat-in-your-m365-apps","outlook-agents-for-m365-copilot-available-in-copilot-chat-in-classic-outlook-for-windows","outlook-new-copilot-entry-point-in-classic-outlook","app-management","auditing"]
controls:
  - governs: "Whether the Copilot app (Copilot Chat in Outlook and the Microsoft Copilot app) is blocked for the whole organisation"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Integrated Apps > Available Apps > app > Block app"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    api: null
    note: "Global Admins only. Blocks Copilot Chat in Outlook for every user, licensed users included; not specific to shared mailboxes."
  - governs: "Which users can self-install and use the Copilot app in Outlook and the Microsoft Copilot app"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Integrated Apps > Available Apps > app > Users > Specific users/group in the organization can install"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    api: null
    note: "Global Admins only. Does not affect deployments an admin has already made."
  - governs: "Which delegates hold Full Access on a mailbox, and so can use Copilot Chat on its content"
    scope: "user"
    ui:
      surface: "Exchange admin center"
      path: "Recipients > Mailboxes > mailbox > Mailbox Delegation > Read and manage (Full Access) > Edit > Add members"
      docs: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients"
    api:
      kind: "powershell"
      call: "Add-MailboxPermission -Identity <MailboxIdentity> -User <DelegateIdentity> -AccessRights FullAccess -InheritanceType All"
      docs: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients"
    note: "Remove-MailboxPermission takes the same syntax to remove access. The page's PowerShell example grants Full Access on a shared mailbox."
  - governs: "Audit search for Copilot interactions, Outlook included"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Audit > Activities – operation names"
      docs: "https://learn.microsoft.com/purview/audit-copilot"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog -StartDate <start date> -EndDate <end date> -Operations CopilotInteraction"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps"
    note: "Audit Reader is one role that can search the audit log. AccessedResources can include an email ID in Outlook."
  - governs: "Switch for Copilot Chat in shared and delegate mailboxes only"
    scope: "tenant"
    ui: null
    api: null
    note: "Use the Copilot app block or availability rows, or mailbox permissions, instead."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-11-26T00:16:54"
changes:
  - date: "2026-12-04"
    note: "New briefing: Copilot Chat in shared and delegate mailboxes in classic Outlook desktop, with delegation, Copilot app and audit controls."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 62 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-04"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 62
  confirmed: 58
  unconfirmed: 1
  contradicted: 3
  attempts: 1
  hash: "fb22c942340656d69909f57181c20dd1"
---

## What's changing

Users who have Full Access (read and manage) or folder-level permission on a shared mailbox or another person's mailbox will be able to open Copilot Chat directly from that mailbox in classic Outlook, when the mailbox is added to their Outlook as a resource. That is the roadmap item's description; Microsoft Learn does not describe this change in classic Outlook at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description, set against Microsoft's general Copilot documentation.

The [Microsoft Copilot requirements](https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements) page states that Copilot can use content a user is permitted to access in archive, shared and delegate mailboxes, and that Microsoft Copilot is not available in group mailboxes. It also states that Microsoft Copilot works with supported versions of classic Outlook. Microsoft has renamed Microsoft 365 Copilot Chat to Microsoft Copilot Chat.

The roadmap item describes no admin step: it states that users with these permissions "will now be able to access" Copilot Chat from those mailboxes. Its status is Rolling out, with a target of November CY2026, as General Availability on desktop, in Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD. Microsoft lists the same feature under roadmap item 554936, which covers the web platform in Worldwide only and is marked Launched (target March CY2026); this page covers item 573698, classic Outlook on desktop, including the US Government clouds.

## Why it matters

In many tenants, shared mailboxes hold years of customer, HR and finance mail, and Full Access grants on them build up over time. With Copilot Chat beside the mailbox, a delegate can ask for summaries or lists across it, so whoever already holds Full Access gets a faster way to use it. Nothing new is opened up, but stale or over-broad delegation becomes more consequential.

The change reaches users with the right permissions without an administrator doing anything, and it is rolling out now. The decision to take is whether the current list of Full Access and folder delegates on sensitive shared mailboxes is one you are content to have Copilot work for. Expect questions from shared mailbox users about why Copilot appears in one mailbox and not another, since group mailboxes are not supported.

## Risk assessment

**Data exposure**
- Copilot can use content a user is permitted to access in shared and delegate mailboxes, so every Full Access or folder delegate can now summarise that mailbox's contents through Copilot Chat. Review delegation in the Exchange admin center (controls table) before relying on the existing grants.
- Microsoft documents DLP that can prevent items with specific sensitivity labels from being used in Copilot and Copilot Chat responses ([Manage Copilot Chat](https://learn.microsoft.com/copilot/manage/manage-copilot-chat)); how it applies to mail in shared mailboxes is not stated.

**Security & identity**
- Copilot works within the mailbox permissions the user holds; no new identity or permission is introduced. Full Access granted to a mail-enabled security group extends to every member of the group.

**Autonomy & actions**
- The roadmap item describes access to Copilot Chat from the mailbox and no actions taken on the mailbox's behalf. Full Access does not include sending as the mailbox; Send as and Send on behalf are separate permissions.

**Change & support**
- Users see Copilot Chat in some mailboxes and not others: group mailboxes are not supported, and the roadmap item requires the mailbox to be added as a resource in classic Outlook. Expect helpdesk calls while rollout completes.

## Cost and licensing

- **Licence.** The [Microsoft Copilot requirements](https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements) page states that Microsoft Copilot Chat is available to users with an eligible Microsoft 365 subscription, and that a Microsoft Copilot licence is not required for eligible users of Copilot Chat; it is required for licensed Microsoft Copilot capabilities.
- **Meter.** The roadmap item and the requirements page describe no meter for this feature.
- **Indirect costs.** Admin time to review Full Access and folder delegates on sensitive shared mailboxes, and communication to shared mailbox teams.
- **Not yet published:** whether using Copilot Chat in a shared or delegate mailbox needs the user to hold a Microsoft Copilot licence, rather than only an eligible Microsoft 365 subscription.

## Scope

- **Users:** shared mailbox users and delegates with Full Access (read and manage) and/or mail folder-level permission, when the mailbox is added to classic Outlook as a resource (roadmap item).
- **Mailboxes:** shared and delegate mailboxes in Exchange Online. Microsoft Copilot is not available in group mailboxes.
- **Client:** classic Outlook on desktop. Outlook on the web is covered by roadmap item 554936.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the record lists them.
- **Rollout:** Rolling out, General Availability, target November CY2026.
- **Admin roles:** the Integrated Apps controls for the Copilot app are available only to Global Admins; Audit Reader is one role that can search the audit log.

## Governance guidance

### Before rollout
- List Full Access delegates on shared mailboxes that hold HR, legal or finance mail, using the Exchange admin center or Get-MailboxPermission, and remove grants nobody needs.
- Check which Full Access grants go to mail-enabled security groups, because every member of the group inherits the access Copilot works within.
- Decide whether the Copilot app should stay available to all users in Integrated Apps, or be limited to specific users or groups.
- Brief shared mailbox teams that Copilot Chat can now summarise the shared mailbox, and that group mailboxes are not supported.

### At rollout
- Confirm with a pilot delegate in classic Outlook that Copilot Chat appears when the shared mailbox is added to their profile, and note whether auto-mapped mailboxes behave the same way.
- Route helpdesk questions about missing Copilot Chat to the mailbox type (group mailboxes) and the classic Outlook rollout before escalating.

### After rollout
- Search the audit log for CopilotInteraction records from shared mailbox users in the Microsoft Purview portal, and check whether AccessedResources shows mail from the shared mailbox.
- Re-run the Full Access review on sensitive shared mailboxes on a regular schedule.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Copilot app (Copilot Chat in Outlook and the Microsoft Copilot app) is blocked for the whole organisation</strong><br><small>Tenant</small><br><small class="controls__note">Global Admins only. Blocks Copilot Chat in Outlook for every user, licensed users included; not specific to shared mailboxes.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Integrated Apps › Available Apps › app › Block app <a href="https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users can self-install and use the Copilot app in Outlook and the Microsoft Copilot app</strong><br><small>Group</small><br><small class="controls__note">Global Admins only. Does not affect deployments an admin has already made.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Integrated Apps › Available Apps › app › Users › Specific users/group in the organization can install <a href="https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which delegates hold Full Access on a mailbox, and so can use Copilot Chat on its content</strong><br><small>User</small><br><small class="controls__note">Remove-MailboxPermission takes the same syntax to remove access. The page's PowerShell example grants Full Access on a shared mailbox.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Recipients › Mailboxes › mailbox › Mailbox Delegation › Read and manage (Full Access) › Edit › Add members <a href="https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-MailboxPermission -Identity &lt;MailboxIdentity&gt; -User &lt;DelegateIdentity&gt; -AccessRights FullAccess -InheritanceType All</code> <a href="https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Audit search for Copilot interactions, Outlook included</strong><br><small>Tenant</small><br><small class="controls__note">Audit Reader is one role that can search the audit log. AccessedResources can include an email ID in Outlook.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Audit › Activities – operation names <a href="https://learn.microsoft.com/purview/audit-copilot" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog -StartDate &lt;start date&gt; -EndDate &lt;end date&gt; -Operations CopilotInteraction</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Switch for Copilot Chat in shared and delegate mailboxes only</strong><br><small>Tenant</small><br><small class="controls__note">Use the Copilot app block or availability rows, or mailbox permissions, instead.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- Microsoft Learn documents no setting that turns Copilot Chat off for shared or delegate mailboxes alone at the time of writing (December 2026). The documented switches act on the whole Copilot app in Outlook and elsewhere, or on the mailbox permissions themselves.
- Blocking the Copilot app in Integrated Apps blocks it tenant-wide across the Microsoft Copilot app, Outlook and the web, including for users assigned a Microsoft 365 Copilot licence. On the Integrated Apps page, the Copilot app settings apply to both Microsoft Copilot and the Copilot Chat apps. The availability setting does not affect apps an admin has deployed.
- Microsoft Graph has a beta `copilotPackage: block` operation for Copilot packages, which needs a Microsoft Agent 365 licence and lists the global service only; its reference page does not say whether the Copilot app is one of those packages.
- Full Access granted through Add-MailboxPermission auto-maps the mailbox into the delegate's Outlook profile by default; `-AutoMapping $false` stops that. Full Access assigned to a mail-enabled security group does not open in each member's profile.
- Remove-MailboxFolderPermission removes all permissions a user holds on the specified folder; it cannot remove them selectively.

## Open questions

- Does Copilot Chat in a shared or delegate mailbox in classic Outlook require the user to hold a Microsoft Copilot licence, or does an eligible Microsoft 365 subscription suffice? Watch the Microsoft Copilot requirements page.
- Does a mailbox opened through auto-mapping count as "added as a resource" for this feature, or must users add it themselves? Watch Message center for this roadmap item.
- Do CopilotInteraction audit records identify the shared or delegate mailbox whose mail Copilot read? Watch the Purview audit logs for Copilot page.
- Will Microsoft add a control to turn Copilot off for individual shared mailboxes? Watch Message center for this roadmap item.

<!-- rationale
risk: Medium. Copilot uses content a user is already permitted to access in shared and delegate mailboxes, so broad or stale Full Access grants become easier to mine; no new access is granted.
cost: Low. Microsoft Copilot Chat is available to users with an eligible Microsoft 365 subscription; the cost is admin time to review mailbox delegation and brief shared mailbox users.
impact: Medium. Shared mailbox members and delegates who use classic Outlook notice it: typically service desks, assistants and team inboxes.
-->

<!-- verifier-findings (2026-12-04, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Data exposure; Governance guidance: Before rollout / behaviour: Every Full Access or folder delegate can now summarise that mailbox's contents through Copilot Chat. | Found: Currently Copilot can’t help you read or take action on a mailbox if you only have shared folder permissions in a delegate mailbox. You need full delegate access to be able to read or take action on a delegate mailbox. | Fix: Replace the universal summarisation claim with: 'The roadmap plans direct Chat access for users with Full Access and/or folder-level permission. Microsoft's current shared/delegate-mailbox guide says folder-only permission in a delegate mailbox is insufficient for Copilot to read or act on it; it requires full delegate access.' Cite https://support.microsoft.com/topic/use-copilot-in-shared-mailboxes-and-delegate-mailboxes-3e7e5130-eabe-4c19-94ea-117b2a4c14d6. Retain the roadmap's access wording rather than treating opening Chat as proof of unrestricted mailbox summarisation. | Source: https://support.microsoft.com/topic/use-copilot-in-shared-mailboxes-and-delegate-mailboxes-3e7e5130-eabe-4c19-94ea-117b2a4c14d6
- [unsupported, major] Risk assessment: Security & identity / behaviour: No new identity is introduced by this feature. | Found: Searched: Copilot shared mailbox identity permissions. Read the roadmap, Copilot requirements and shared/delegate-mailbox support guide. These establish user permission boundaries, not whether the new classic Outlook implementation introduces an identity. | Fix: Remove 'no new identity or permission is introduced' and retain 'Copilot works within the mailbox permissions the user holds.'
- [contradicted, blocker] front matter: licensing.model and notes; Cost and licensing; Open questions; rationale: cost / licensing: Microsoft has not published whether reading shared or delegate mailbox content through Copilot Chat needs a Microsoft Copilot licence, leaving inclusion in an eligible base subscription unresolved. | Found: You must have a Microsoft Copilot license to read or take action in shared mailbox or delegate mailbox items. | Fix: Replace the unpublished-licensing statements, including the open question, with: 'Microsoft's shared/delegate-mailbox guide requires a Microsoft Copilot licence to read or take action on shared or delegate mailbox items. The roadmap adds direct access in classic Outlook and states no different licensing rule.' Cite https://support.microsoft.com/topic/use-copilot-in-shared-mailboxes-and-delegate-mailboxes-3e7e5130-eabe-4c19-94ea-117b2a4c14d6. Retain licensing.model 'included' as inclusion in the named Microsoft Copilot licence, not the base Microsoft 365 subscription, and replace licensing.notes with that statement. Replace the cost rationale with 'Low. This change adds a mailbox entry point; review delegation and brief users. Microsoft requires a Microsoft Copilot licence for reading shared or delegate mailbox items.' | Source: https://support.microsoft.com/topic/use-copilot-in-shared-mailboxes-and-delegate-mailboxes-3e7e5130-eabe-4c19-94ea-117b2a4c14d6
- [contradicted, blocker] Risk assessment: Data exposure, DLP qualification / absence: How the sensitivity-label DLP control applies to mail in shared mailboxes is not stated. | Found: A rule configured to protect items with sensitivity labels applies to Microsoft 365 Copilot, Copilot Chat, and Cowork and supports the following content: - Emails sent on or after January 1, 2025. - Calendar invites aren't supported. | Fix: Replace 'how it applies to mail in shared mailboxes is not stated' with 'The Copilot DLP location covers labelled emails sent on or after January 1, 2025; calendar invites are not supported.' Cite https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about. Its email coverage is not restricted to primary mailboxes. | Source: https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters: summaries or lists across the mailbox / behaviour: Copilot can summarise and list emails in shared mailboxes. | Found: Summarize recent emails in <mailbox@domain.com> mailbox List all the emails around <topic> from < mailbox@domain.com > mailbox | Fix: Cite https://support.microsoft.com/topic/use-copilot-in-shared-mailboxes-and-delegate-mailboxes-3e7e5130-eabe-4c19-94ea-117b2a4c14d6 for the general shared-mailbox summarisation and listing capability; keep the classic Outlook entry point attributed to the roadmap. | Source: https://support.microsoft.com/topic/use-copilot-in-shared-mailboxes-and-delegate-mailboxes-3e7e5130-eabe-4c19-94ea-117b2a4c14d6
-->
