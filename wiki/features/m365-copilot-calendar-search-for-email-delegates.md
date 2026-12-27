---
title: "Microsoft Copilot Chat: delegates search another person's calendar for meetings"
slug: "m365-copilot-calendar-search-for-email-delegates"
roadmapId: 413718
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Delegates who already have access to someone else's calendar can ask Copilot Chat to find that person's meetings. No new permission is granted; administrators should check who holds calendar access before assistants rely on it."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "medium"
impact: "medium"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "A Microsoft Copilot licence is required to search for meetings on another person's calendar, according to Use Copilot search in calendar items as a delegate."
audiences: ["m365-admin","service-owner","end-user"]
tags: ["copilot-chat","m365-copilot","exchange","outlook","oversharing"]
sources:
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Use Copilot search in calendar items as a delegate"
    url: "https://support.microsoft.com/topic/use-copilot-search-in-calendar-items-as-a-delegate-2227730b-4d67-4156-8a1c-dccac8fe6577"
    kind: "docs"
  - title: "Share and access a calendar with edit or delegate permissions in Outlook"
    url: "https://support.microsoft.com/outlook/sharing/share-and-access-a-calendar-with-edit-or-delegate-permissions-in-outlook"
    kind: "docs"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Privacy and protections"
    url: "https://learn.microsoft.com/copilot/plan/privacy-and-protections"
    kind: "learn"
  - title: "Understand calendar and delegate permissions in Exchange Online"
    url: "https://learn.microsoft.com/exchange/collaboration-exo/shared-calendars/understand-calendar-delegate-permissions"
    kind: "learn"
  - title: "Manage calendar permissions in Exchange Online"
    url: "https://learn.microsoft.com/exchange/collaboration-exo/shared-calendars/manage-calendar-permissions"
    kind: "learn"
  - title: "Microsoft Copilot and on-premises mailboxes"
    url: "https://learn.microsoft.com/exchange/hybrid-deployment/exchange-hybrid-and-copilot-behaviour"
    kind: "learn"
  - title: "Apps for Microsoft 365 that work across application hosts"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 413718"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=413718"
    kind: "roadmap"
videos: []
related: ["m365-copilot-copilot-chat-in-outlook-expands-to-reason-over-inbox-calendar-and-ente-531910","app-management"]
controls:
  - governs: "Which users hold access to a person's calendar, and at what role"
    scope: "user"
    ui:
      surface: "Outlook (classic)"
      path: "File > Account Settings > Delegate Access > delegate > Permissions"
      docs: "https://support.microsoft.com/outlook/sharing/share-and-access-a-calendar-with-edit-or-delegate-permissions-in-outlook"
    api:
      kind: "powershell"
      call: "Set-MailboxFolderPermission -Identity \"${CalendarOwner}:\\Calendar\" -User $User -AccessRights Reviewer"
      docs: "https://learn.microsoft.com/exchange/collaboration-exo/shared-calendars/manage-calendar-permissions"
    note: "Changes an existing folder entry. Exchange documentation says complete delegate relationships are configured in Outlook while the owner is signed in. The UI route is used by the calendar owner to change a delegate's folder permissions."
  - governs: "Removing a user's access to a person's calendar"
    scope: "user"
    ui:
      surface: "Outlook on the web"
      path: "Calendar > Home > Share Calendar > person > Remove"
      docs: "https://support.microsoft.com/outlook/sharing/share-and-access-a-calendar-with-edit-or-delegate-permissions-in-outlook"
    api:
      kind: "powershell"
      call: "Remove-MailboxFolderPermission -Identity \"${CalendarOwner}:\\Calendar\" -User $User"
      docs: "https://learn.microsoft.com/exchange/collaboration-exo/shared-calendars/manage-calendar-permissions"
    note: "Removes the user's entire permission entry on the calendar folder. The calendar owner uses this UI route to stop sharing the calendar."
  - governs: "Whether the Copilot app (Copilot Chat in Outlook and the Microsoft Copilot app) is blocked for the whole organisation"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Integrated Apps > Available Apps > app > Block app"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    api: null
    note: "Global Admin. Blocks the whole Copilot app, not delegate search alone; applies in the Microsoft Copilot application and Outlook."
  - governs: "Which users can self-install and use the Copilot app"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Integrated Apps > Available Apps > app > Users > Specific users/group in the organization can install"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    api: null
    note: "Global Admin. Scopes the Copilot app as a whole; it does not separate delegate calendar search from other Copilot Chat use. Availability restrictions do not affect previous admin deployments."
  - governs: "Tenant-wide switch for delegate calendar search in Copilot Chat"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting specific to this feature at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-03-11T23:30:17"
changes:
  - date: "2026-12-05"
    note: "New briefing: delegate calendar search in Copilot Chat, with the Exchange calendar permission and Copilot app controls that govern it."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 7 of 51 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected: a Microsoft Copilot licence is required for delegate calendar search (cost now medium); added the Outlook routes for changing and removing calendar access; scope narrowed to set-up delegates; availability control clarified."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 50 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 57 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 54 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 54
  confirmed: 53
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "c65732faa6a462f68c6da90662894a9a"
---

## What's changing

Delegates who already have access to another user's calendar can search for that person's meetings by asking Copilot Chat. Microsoft's release notes say "Delegates can use Copilot Chat to search for meetings on behalf of the person whose calendar they manage", and that this previously required manual navigation in Outlook. Microsoft's suggested prompts include asking for upcoming meetings on the managed calendar and searching for meeting details such as attendees or topics.

The feature does not create calendar access. The Microsoft Copilot requirements page says Copilot can use content that a user is permitted to access in archive, shared and delegate mailboxes, so what a delegate can find depends on the calendar permissions already in place in Exchange Online. Microsoft Learn documents no admin switch specific to this feature at the time of writing (December 2026); delegates use it when they ask Copilot Chat about the other person's calendar.

The roadmap item is **Launched**, with a target of February CY2026, for General Availability and Targeted Release on Android, Desktop, iOS, Mac and Web. Microsoft's release notes list it among updates released between March 10 and March 24, 2026.

## Why it matters

Copilot Chat turns calendar access that was granted years ago, often for one assistant or one project, into something that can be queried in plain language. Delegates who rarely opened the other calendar can now ask for meeting topics and attendees in one prompt. That is the intended benefit for executive assistants, and it is also the reason to check who still holds calendar permissions on senior or sensitive calendars.

If nobody acts, delegates keep exactly the calendar access they have today and can use Copilot Chat to search it. The work for administrators is a permissions review, not a new setting.

## Risk assessment

**Data exposure**

- Copilot reads what the delegate is already permitted to see in the other mailbox. Stale or over-broad calendar entries (for example a former assistant still holding `Editor`) become easier to exploit through search. Review them with the Exchange Online PowerShell rows in the controls table.
- Delegate access does not include viewing private calendar items unless the `CanViewPrivateItems` flag is set, according to Exchange Online documentation. Microsoft has not said how Copilot Chat treats private items for delegates; see Open questions.

**Security & identity**

- No new identity or permission is introduced: the delegate searches as themselves, within their existing calendar role.

**Autonomy & actions**

- Microsoft describes searching for meetings. The release notes describe no scheduling or changes made on the other person's behalf as part of this feature.

**Change & support**

- Expect assistants to ask why Copilot returns some meetings and not others; the answer usually lies in the calendar role (for example `LimitedDetails` shows free/busy, subject and location only) or in the owner's mailbox not being in Exchange Online.

## Cost and licensing

- **Licence:** Microsoft's release notes list the feature under Microsoft 365 Copilot Chat. The [Microsoft Copilot requirements](https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements) page says a Microsoft Copilot licence isn't required for Copilot Chat, and that the availability of a specific experience can depend on the app, licence and tenant configuration. The [Privacy and protections](https://learn.microsoft.com/copilot/plan/privacy-and-protections) page says access to full work data through Work IQ and semantic indexing is only available for users with the Microsoft Copilot licence. A Microsoft Copilot licence is required to search for meetings on another person's calendar, according to [Use Copilot search in calendar items as a delegate](https://support.microsoft.com/topic/use-copilot-search-in-calendar-items-as-a-delegate-2227730b-4d67-4156-8a1c-dccac8fe6577).
- **Meter:** no meter is documented for this feature at the time of writing.
- **Indirect cost:** admin time to review calendar permissions on delegated calendars, and help-desk time explaining what delegates can and cannot find.

## Scope

- **Who:** Users set up as delegates with appropriate calendar permissions and a Microsoft Copilot licence are in scope ([Use Copilot search in calendar items as a delegate](https://support.microsoft.com/topic/use-copilot-search-in-calendar-items-as-a-delegate-2227730b-4d67-4156-8a1c-dccac8fe6577)). In Exchange Online, an Outlook delegate has the `Editor` calendar role and a `Delegate` sharing permission flag.
- **Mailboxes:** the requirements page says an Exchange Online mailbox is required for experiences that use email, calendar, meeting or other mailbox data. Microsoft Copilot has no access to on-premises mailboxes.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap item lists it.
- **Platforms:** Android, Desktop, iOS, Mac and Web.
- **Rollout:** General Availability and Targeted Release; status Launched.

## Governance guidance

### Before rollout

- Identify executives and other people with sensitive calendars, and list who holds permissions on their calendar folders with `Get-MailboxFolderPermission` in Exchange Online PowerShell.
- Remove calendar entries for people who no longer need them with `Remove-MailboxFolderPermission`.
- Lower roles that are broader than the work needs (for example `Editor` to `Reviewer`) with `Set-MailboxFolderPermission`, leaving full delegate relationships to be managed in Outlook by the calendar owner.

### At rollout

- Tell assistants that Copilot Chat can now search the calendars they manage, and that results follow their existing calendar role.
- Tell calendar owners that their delegates can find their meetings through Copilot Chat, and how to review delegates in Outlook.

### After rollout

- Recheck delegate and calendar permissions on sensitive calendars when assistants change roles.
- Use the Copilot app block under Integrated Apps when the whole app must be withheld. User availability controls self-installation and use but does not affect previous admin deployments; neither control targets delegate search alone.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users hold access to a person's calendar, and at what role</strong><br><small>User</small><br><small class="controls__note">Changes an existing folder entry. Exchange documentation says complete delegate relationships are configured in Outlook while the owner is signed in. The UI route is used by the calendar owner to change a delegate's folder permissions.</small></td><td data-label="Admin UI"><strong>Outlook (classic)</strong><br>File › Account Settings › Delegate Access › delegate › Permissions <a href="https://support.microsoft.com/outlook/sharing/share-and-access-a-calendar-with-edit-or-delegate-permissions-in-outlook" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MailboxFolderPermission -Identity &quot;${CalendarOwner}:\Calendar&quot; -User $User -AccessRights Reviewer</code> <a href="https://learn.microsoft.com/exchange/collaboration-exo/shared-calendars/manage-calendar-permissions" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Removing a user's access to a person's calendar</strong><br><small>User</small><br><small class="controls__note">Removes the user's entire permission entry on the calendar folder. The calendar owner uses this UI route to stop sharing the calendar.</small></td><td data-label="Admin UI"><strong>Outlook on the web</strong><br>Calendar › Home › Share Calendar › person › Remove <a href="https://support.microsoft.com/outlook/sharing/share-and-access-a-calendar-with-edit-or-delegate-permissions-in-outlook" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Remove-MailboxFolderPermission -Identity &quot;${CalendarOwner}:\Calendar&quot; -User $User</code> <a href="https://learn.microsoft.com/exchange/collaboration-exo/shared-calendars/manage-calendar-permissions" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the Copilot app (Copilot Chat in Outlook and the Microsoft Copilot app) is blocked for the whole organisation</strong><br><small>Tenant</small><br><small class="controls__note">Global Admin. Blocks the whole Copilot app, not delegate search alone; applies in the Microsoft Copilot application and Outlook.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Integrated Apps › Available Apps › app › Block app <a href="https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users can self-install and use the Copilot app</strong><br><small>User</small><br><small class="controls__note">Global Admin. Scopes the Copilot app as a whole; it does not separate delegate calendar search from other Copilot Chat use. Availability restrictions do not affect previous admin deployments.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Integrated Apps › Available Apps › app › Users › Specific users/group in the organization can install <a href="https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch for delegate calendar search in Copilot Chat</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting specific to this feature at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no switch for delegate calendar search on its own at the time of writing (December 2026). What a delegate can find is governed by the calendar folder permissions in Exchange Online, so those are the working controls.

- Exchange Online documentation says to configure complete delegate relationships in Outlook while the calendar owner is signed in, and not to use folder permission commands alone as a substitute. The PowerShell rows change or remove a user's calendar folder entry; they do not create a full delegate relationship.
- The Integrated Apps controls act on the Copilot app as a whole. The Microsoft 365 admin center page says the Copilot app settings apply to both Microsoft Copilot and the Copilot Chat apps, and that a block applies in the Microsoft Copilot application and Outlook. The page says those controls are only available to Global Admins.

## Open questions

- Does Copilot Chat return private meetings to a delegate who lacks the `CanViewPrivateItems` flag, and how are private items shown to one who has it?
- Does the feature use access granted through calendar folder permissions alone (for example `Reviewer`), or only full Outlook delegate relationships?
- Will Microsoft add a tenant or per-user setting to turn delegate calendar search off without blocking Copilot Chat?

<!-- rationale
risk: Low. Microsoft says Copilot uses content a user is already permitted to access in delegate mailboxes, so the feature makes existing calendar permissions easier to use rather than granting new ones.
cost: Medium. Delegates need a Microsoft Copilot licence to search another person's calendar; administrators also spend time reviewing calendar permissions.
impact: Medium. Executive assistants and other calendar delegates notice it; people whose calendars are delegated may find their meetings retrieved through Copilot Chat.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; controls[0].note; Governance controls table / admin-path: The calendar owner changes a delegate's folder permissions in classic Outlook at File > Account Settings > Delegate Access > delegate > Permissions. | Found: In classic Outlook, select the File tab, then select Account Settings > Delegate Access. Select the name of the delegate for whom you want to change permissions, and then select Permissions. Change the permissions for any Outlook folder that the delegate has access to. | Fix: Keep the route, which reaches the correct dialog. Append to controls[0].note and the rendered row: 'In the Permissions dialog, change the permissions for the Calendar folder.' | Source: https://support.microsoft.com/outlook/sharing/share-and-access-a-calendar-with-edit-or-delegate-permissions-in-outlook
- [supported, minor] controls[0].api; Governance controls table; Governance guidance: Before rollout / command: Set-MailboxFolderPermission -Identity "${CalendarOwner}:\Calendar" -User $User -AccessRights Reviewer sets an existing calendar entry to Reviewer. | Found: The values that you specify replace the existing permissions for the user on the folder. Reviewer: FolderVisible, ReadItems. The Identity parameter specifies the target mailbox and folder. The syntax is MailboxID:\ParentFolder[\SubFolder]. | Fix: Keep the command and its existing docs link. Add 'Set-MailboxFolderPermission' at https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxfolderpermission to sources; this reference verifies Reviewer for the cmdlet. | Source: https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxfolderpermission
- [supported, minor] controls[2].governs; controls[2].note; Governance guidance: After rollout; Governance controls / applicability: The Integrated Apps block governs the whole Copilot app for all users in Microsoft Copilot and Outlook, not delegate search alone. | Found: The CoPilot app settings apply to both Microsoft Copilot and the Copilot Chat apps. When you choose to block an app, it is blocked for all users in your organization. The app is only be blocked in the Microsoft Copilot application and Outlook. | Fix: Append to the Governance controls app-block paragraph: 'Microsoft guidance differs on Teams: the cross-application-apps page limits this block to Microsoft Copilot and Outlook, while Manage Copilot Chat says it also blocks Teams.' Cite and add https://learn.microsoft.com/copilot/manage/manage-copilot-chat to sources; retain the documented route. | Source: https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365
- [contradicted, minor] Governance guidance: Before rollout; Governance controls table / consistency: The checklist requires a calendar-permissions review with Get-MailboxFolderPermission, but the controls table has no review operation. | Found: Before rollout: 'list who holds permissions on their calendar folders with Get-MailboxFolderPermission'. The calendar controls table provides Set-MailboxFolderPermission and Remove-MailboxFolderPermission, but no permissions-review operation. | Fix: Replace the first Before rollout bullet with 'Identify executives and other people with sensitive calendars.' This removes the permissions-review operation missing from the table; do not add a control row.
-->
