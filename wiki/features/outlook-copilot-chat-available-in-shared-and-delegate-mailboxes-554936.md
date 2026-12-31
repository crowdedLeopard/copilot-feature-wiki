---
title: "Outlook on the web: Copilot Chat in shared and delegate mailboxes in new Outlook (Worldwide)"
slug: "outlook-copilot-chat-available-in-shared-and-delegate-mailboxes-554936"
roadmapId: 554936
topic: "modern-work"
products: ["Outlook"]
summary: "Delegates with Full Access or folder permission can open Copilot Chat from shared and delegate mailboxes in new Outlook on the web (Worldwide). Launched; review who holds Full Access on sensitive mailboxes."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "March CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "on"
action: "act-now"
licensing:
  model: "mixed"
  notes: "Microsoft's requirements page says a Microsoft Copilot licence isn't required for Copilot Chat for eligible users. Its overview says users without that licence can't use organisational data via Microsoft Graph in Copilot Chat; licensed users can."
audiences: ["m365-admin","service-owner","security","end-user"]
tags: ["outlook","copilot-chat","shared-mailboxes","delegation","exchange","app-management","auditing"]
sources:
  - title: "Outlook: Copilot Chat available in shared and delegate mailboxes"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=554936"
    kind: "roadmap"
  - title: "Outlook: Copilot Chat available in shared and delegate mailboxes"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=573698"
    kind: "roadmap"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Release notes for Outlook for Windows (new)"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new"
    kind: "learn"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/copilot/previous-year-release-notes"
    kind: "learn"
  - title: "Manage Copilot Chat"
    url: "https://learn.microsoft.com/copilot/manage/manage-copilot-chat"
    kind: "learn"
  - title: "Audit logs for Copilot and AI applications"
    url: "https://learn.microsoft.com/purview/audit-copilot"
    kind: "learn"
  - title: "Copilot interaction events overview"
    url: "https://learn.microsoft.com/office/office-365-management-api/copilot-schema"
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
    url: "https://learn.microsoft.com/copilot/manage/copilot-admin-reports"
    kind: "learn"
  - title: "Audit search for Copilot interactions, Outlook included (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps"
    kind: "learn"
videos: []
related: ["outlook-copilot-chat-available-in-shared-and-delegate-mailboxes","shared-mailboxes","m365-copilot-access-copilot-chat-in-your-m365-apps","app-management","auditing"]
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
    note: "Remove-MailboxPermission takes the same syntax to remove access."
  - governs: "Audit search for Copilot interactions, Outlook included"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Solutions > Audit > Search > Workloads > Copilot"
      docs: "https://learn.microsoft.com/copilot/manage/copilot-admin-reports"
    api:
      kind: "powershell"
      call: "Search-UnifiedAuditLog -StartDate <ExDateTime> -EndDate <ExDateTime> -Operations CopilotInteraction"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps"
    note: "Audit Reader is one role that can search the audit logs. AccessedResources can include an email ID in Outlook."
  - governs: "Switch for Copilot Chat in shared and delegate mailboxes only"
    scope: "tenant"
    ui: null
    api: null
    note: "Use the Copilot app block or availability rows, or mailbox permissions, instead."
confidence: "medium"
created: "2026-12-10"
updated: "2026-12-11"
roadmapModified: "2026-06-17T23:15:06"
changes:
  - date: "2026-12-10"
    note: "New briefing: Copilot Chat in shared and delegate mailboxes in new Outlook on the web (Worldwide), with delegation, Copilot app and audit controls."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 52 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-11"
    note: "Corrected the auto-mapping note: Full Access auto-maps the mailbox by default for individual users only; auto-mapping does not work for group grants."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 57 statements confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 60 statements confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 59 statements confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 65 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 64 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 61 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 61
  confirmed: 61
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "cc79600372ccf8c33a7237ad12fd0f1d"
---

## What's changing

Users who hold Read and manage (Full Access) and/or mail folder-level permission on a shared mailbox or another person's mailbox can open Copilot Chat directly from that mailbox in new Outlook. That is the roadmap item's description. Microsoft Learn has no page for this change on the web, so what follows about its behaviour rests on the roadmap and on Microsoft's general Copilot documentation.

Microsoft's [Copilot requirements](https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements) page states that Copilot can use content a user is permitted to access in archive, shared and delegate mailboxes, and that Microsoft Copilot isn't available in group mailboxes. The [release notes for new Outlook for Windows](https://learn.microsoft.com/officeupdates/release-notes-outlook-new) list the same capability on June 18, 2026: shared mailbox and delegate users can use Copilot Chat directly from their shared and delegate mailboxes. Separately, the [2025 Copilot release notes](https://learn.microsoft.com/copilot/previous-year-release-notes) record that users with shared mailbox permissions can ground Copilot responses in shared mail content (roadmap 488797).

The roadmap item names no admin step: users with these permissions "will now be able to access" Copilot Chat from those mailboxes. Its status is Launched, with a target of March CY2026, released as General Availability and Targeted Release on the web, in Worldwide (Standard Multi-Tenant). Microsoft lists the same feature under roadmap item 573698, which covers the desktop platform and adds GCC, GCC High and DoD; this page covers item 554936, the web platform in Worldwide only.

## Why it matters

Shared mailboxes often hold years of customer, HR and finance mail, and Full Access grants on them build up over time. With Copilot Chat beside the mailbox, whoever already holds Full Access gets a faster way to search and summarise it. Nothing new is opened up, but stale or over-broad delegation becomes more consequential.

The feature has launched and reaches users with the right permissions without an administrator doing anything. The decision to take is whether the current Full Access and folder delegates on sensitive shared mailboxes are people you are content to have Copilot work for. Expect questions about why Copilot Chat works in one mailbox and not another, since group mailboxes are not supported.

## Risk assessment

**Data exposure**
- Copilot can use content a user is permitted to access in shared and delegate mailboxes ([requirements](https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements)), so the reach is set by Exchange delegation. Review Full Access grants in the Exchange admin center (controls table).
- Microsoft's [Manage Copilot Chat](https://learn.microsoft.com/copilot/manage/manage-copilot-chat) page says DLP can prevent items with specific sensitivity labels from being used in response summarisation in Microsoft Copilot and Copilot Chat.

**Security & identity**
- Full Access granted to a mail-enabled security group extends to every member of the group; check group grants as well as individual ones.

**Autonomy & actions**
- The roadmap item describes access to Copilot Chat from the mailbox, not actions taken by it. Full Access doesn't allow the delegate to send messages from the mailbox; Send as and Send on behalf are separate permissions.

**Change & support**
- Users see Copilot Chat in some mailboxes and not others: Microsoft Copilot isn't available in group mailboxes. Expect helpdesk calls from shared mailbox teams.

## Cost and licensing

- **Licence.** The [Microsoft Copilot requirements](https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements) page states that a Microsoft Copilot license isn't required for Copilot Chat for eligible users, and that users need a Microsoft Copilot license for licensed Microsoft Copilot capabilities. The [Microsoft Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) says Copilot Chat (Basic) users can't use organisational data via Microsoft Graph and must upload content, work with open content in Outlook, or use a pay-as-you-go agent; Microsoft 365 Copilot (Premium) uses both web and organisational data. The roadmap item states no licensing rule of its own.
- **Meter.** The roadmap item and the requirements page describe no meter for this feature.
- **Indirect costs.** Admin time to review Full Access and folder delegates on sensitive shared mailboxes, and communication to shared mailbox teams.

## Scope

- **Users:** shared mailbox users and delegates with Read and manage (Full Access) and/or mail folder-level permission (roadmap item).
- **Mailboxes:** shared and delegate mailboxes; Microsoft Copilot isn't available in group mailboxes.
- **Client:** new Outlook, web platform. Desktop is covered by roadmap item 573698.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the record lists it.
- **Rollout:** Launched; General Availability and Targeted Release; target March CY2026.
- **Admin roles:** the Integrated Apps controls are only available to Global Admins; Audit Reader is one role that can search the audit logs.

## Governance guidance

### Before rollout
- List Full Access delegates on shared mailboxes that hold HR, legal or finance mail in the Exchange admin center, and remove grants nobody needs.
- Check which Full Access grants go to mail-enabled security groups, because every member gets the access Copilot works within.
- Decide whether the Copilot app stays available to all users in Integrated Apps or is limited to specific users or groups.

### At rollout
- Confirm with a pilot delegate in new Outlook on the web that Copilot Chat opens from a shared mailbox and answers about its mail.
- Tell shared mailbox teams that group mailboxes are not supported, so helpdesk calls about missing Copilot Chat can be triaged quickly.

### After rollout
- Search the audit log in the Microsoft Purview portal for Copilot interactions by shared mailbox users, and check what AccessedResources records for mail they asked about.
- Repeat the Full Access review on sensitive shared mailboxes on a regular schedule.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Copilot app (Copilot Chat in Outlook and the Microsoft Copilot app) is blocked for the whole organisation</strong><br><small>Tenant</small><br><small class="controls__note">Global Admins only. Blocks Copilot Chat in Outlook for every user, licensed users included; not specific to shared mailboxes.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Integrated Apps › Available Apps › app › Block app <a href="https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users can self-install and use the Copilot app in Outlook and the Microsoft Copilot app</strong><br><small>Group</small><br><small class="controls__note">Global Admins only. Does not affect deployments an admin has already made.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Integrated Apps › Available Apps › app › Users › Specific users/group in the organization can install <a href="https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which delegates hold Full Access on a mailbox, and so can use Copilot Chat on its content</strong><br><small>User</small><br><small class="controls__note">Remove-MailboxPermission takes the same syntax to remove access.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Recipients › Mailboxes › mailbox › Mailbox Delegation › Read and manage (Full Access) › Edit › Add members <a href="https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-MailboxPermission -Identity &lt;MailboxIdentity&gt; -User &lt;DelegateIdentity&gt; -AccessRights FullAccess -InheritanceType All</code> <a href="https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-permissions-for-recipients" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Audit search for Copilot interactions, Outlook included</strong><br><small>Tenant</small><br><small class="controls__note">Audit Reader is one role that can search the audit logs. AccessedResources can include an email ID in Outlook.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Solutions › Audit › Search › Workloads › Copilot <a href="https://learn.microsoft.com/copilot/manage/copilot-admin-reports" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Search-UnifiedAuditLog -StartDate &lt;ExDateTime&gt; -EndDate &lt;ExDateTime&gt; -Operations CopilotInteraction</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/search-unifiedauditlog?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Switch for Copilot Chat in shared and delegate mailboxes only</strong><br><small>Tenant</small><br><small class="controls__note">Use the Copilot app block or availability rows, or mailbox permissions, instead.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- Microsoft Learn documents no setting that turns Copilot Chat off for shared or delegate mailboxes alone at the time of writing (December 2026). The documented switches act on the whole Copilot app, or on the mailbox permissions themselves.
- On the Integrated Apps page, the Copilot app settings apply to both Microsoft Copilot and the Copilot Chat apps. Blocking the Copilot app blocks it tenant-wide across the Microsoft Copilot app, Outlook and the web, including for users assigned a Microsoft 365 Copilot license. The availability setting doesn't affect apps an admin has deployed.
- Microsoft Graph has a beta `copilotPackage: block` operation that blocks a Copilot package; it requires a Microsoft Agent 365 license, and its reference doesn't say whether the Copilot app is one of those packages.
- For individual users, Full Access granted through Add-MailboxPermission auto-maps the mailbox into the delegate's Outlook profile by default; `-AutoMapping $false` stops that. Auto-mapping does not work for group grants.

## Open questions

- For a delegate without a Microsoft Copilot licence, does Copilot Chat in a shared mailbox reach only the open message, or the mailbox's wider content? Watch the Microsoft Copilot overview page.
- Does Copilot Chat behave differently for folder-level delegates than for Full Access delegates in new Outlook on the web? Watch Message center for this roadmap item.
- Do Copilot interaction audit records identify which shared or delegate mailbox Copilot read? Watch the Purview audit logs for Copilot page.
- Will Microsoft add a control to turn Copilot Chat off for individual shared mailboxes? Watch Message center.

<!-- rationale
risk: Medium. Copilot can use content a user is permitted to access in shared and delegate mailboxes, so broad or stale Full Access grants become easier to search and summarise; no new access is granted.
cost: Low. Copilot Chat needs no Microsoft Copilot licence for eligible users; organisational data through Microsoft Graph needs the licensed experience. The direct cost here is admin time to review delegation.
impact: Medium. Shared mailbox members and delegates who use new Outlook on the web notice it: service desks, assistants and team inboxes.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Cost and licensing: Licence; front matter: licensing.notes / behaviour: Microsoft 365 Copilot Premium uses both web and organisational data through Microsoft Graph. | Found: **Microsoft 365 Copilot (Premium)** uses **both** web and organizational data via [Microsoft Graph] ... When Work IQ is **off**, Copilot responses aren't grounded in Microsoft Graph and Work IQ. | Fix: After the Premium grounding sentence in Cost and licensing, add: 'When Work IQ is off, Copilot responses are not grounded in Microsoft Graph or Work IQ.' This qualification is documented at https://learn.microsoft.com/copilot/plan/copilot-overview. | Source: https://learn.microsoft.com/copilot/plan/copilot-overview
-->
