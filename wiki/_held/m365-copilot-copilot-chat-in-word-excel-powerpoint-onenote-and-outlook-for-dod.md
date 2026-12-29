---
title: "Microsoft Copilot Chat: side pane in Word, Excel, PowerPoint, OneNote and Outlook for DoD users"
slug: "m365-copilot-copilot-chat-in-word-excel-powerpoint-onenote-and-outlook-for-dod"
roadmapId: 502855
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Copilot Chat opens from a side pane in Word, Excel, PowerPoint, OneNote and Outlook for DoD users with a Microsoft 365 licence or a Microsoft 365 Copilot licence. Decide who should have it and how users without the Copilot add-on are handled."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["DoD"]
platforms: ["Android","Desktop","iOS","Mac","Web"]
targetDate: "November CY2025"
previewDate: null
risk: "medium"
cost: "low"
impact: "high"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "The roadmap item says the pane is available to Copilot Chat users with a Microsoft 365 licence and to Microsoft 365 Copilot licensed users. Microsoft Copilot is an add-on in DoD for listed plans including Microsoft 365 G5 and G3 (License options page)."
audiences: ["m365-admin","security","service-owner","change-adoption"]
tags: ["copilot-chat","m365-copilot","word","excel","powerpoint","onenote","outlook","microsoft-365-apps","unlicensed-users","web-grounding","licensing","dod"]
sources:
  - title: "Microsoft 365 Roadmap 502855"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=502855"
    kind: "roadmap"
  - title: "Microsoft Copilot (service description)"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot"
    kind: "learn"
  - title: "Understand Microsoft U.S. government cloud environments for Microsoft 365 and Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/gov-overview"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "License options for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/copilot-license-options"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Manage Copilot Chat"
    url: "https://learn.microsoft.com/copilot/manage/manage-copilot-chat"
    kind: "learn"
  - title: "Supported Copilot resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-copilot-resources"
    kind: "learn"
  - title: "Apps for Microsoft 365 that work across application hosts"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    kind: "learn"
  - title: "Copilot features in Word, Excel, PowerPoint, Outlook and OneNote (connected experiences that analyse content) (Group Policy Management)"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    kind: "learn"
  - title: "Which users hold a Microsoft 365 Copilot licence (Premium rather than Basic experience) (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a Microsoft 365 Copilot licence (Premium rather than Basic experience) (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["m365-copilot-copilot-chat-in-word-excel-powerpoint-and-onenote-for-gcc-m","m365-copilot-access-copilot-chat-in-your-m365-apps","m365-copilot-copilot-chat-in-outlook-expands-to-reason-over-inbox-calendar-and-enterprise","m365-copilot-m365-admin-center-usage-reports-copilot-chat-for-gcc-gcc-high-and-dod","licensing"]
controls:
  - governs: "Copilot features in Word, Excel, PowerPoint, Outlook and OneNote (connected experiences that analyse content)"
    scope: "user"
    ui:
      surface: "Group Policy Management"
      path: "User Configuration > Policies > Administrative Templates > Microsoft Office 2016 > Privacy > Trust Center > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    api:
      kind: "other"
      call: "Registry: HKEY_CURRENT_USER\\Software\\Policies\\Microsoft\\office\\16.0\\common\\privacy \"usercontentdisabled\"=dword:00000002"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    note: "2=Disabled. Also turns off other connected experiences that analyse content. Can be set through Cloud Policy too."
  - governs: "Whether the Copilot app (Copilot Chat in Outlook and the Microsoft Copilot app) is blocked for the whole organisation"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Integrated Apps > Available Apps > app > Block app"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    api: null
    note: "Global Administrator. Blocks for licensed users too; affects Outlook and the Microsoft Copilot app, not Teams."
  - governs: "Which users can self-install and use the Copilot app (Copilot Chat in Outlook)"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Integrated Apps > Available Apps > app > Users > Specific users/group in the organization can install"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    api: null
    note: "Global Administrator. Recommended for a group of only licensed users. This availability setting does not affect administrator-deployed apps; previous administrator deployments are still honoured."
  - governs: "Which users hold a Microsoft 365 Copilot licence (Premium rather than Basic experience)"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Decides Premium versus Basic; it does not remove the Basic pane from users without the add-on."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2025-11-21T00:00:57"
changes:
  - date: "2026-11-29"
    note: "New briefing: Copilot Chat side pane in Word, Excel, PowerPoint, OneNote and Outlook for DoD, with the web-app gap for Basic users and the documented app-side and Outlook controls."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 61 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected: Premium organisational-data grounding now depends on Work IQ being on; the Integrated Apps availability control covers self-installation only, not admin deployments; reworded the licence-review step; noted the Manage Copilot Chat page's differing Teams statement."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 65 statements confirmed"
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 65 statements confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 68 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 65 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 63 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 67 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 61 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-29"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 61
  confirmed: 60
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "5ed8523faf614d1821440793760b6dbb"
---

## What's changing

Users in the US Department of Defense (DoD) cloud can open Copilot Chat from a side pane in Word, Excel, PowerPoint, OneNote and Outlook. The roadmap item says this is available to Copilot Chat users with a Microsoft 365 licence and to users with a Microsoft 365 Copilot licence, and lists desktop, Mac, web, iOS and Android.

Microsoft's [Copilot service description](https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot#feature-availability) lists Copilot Chat in Word, Excel, PowerPoint and OneNote as available in DoD for Microsoft 365 Copilot (Basic) and Microsoft 365 Copilot (Premium) users, with two qualifications: Copilot Chat "is currently not available in Web apps for M365 Copilot (Basic) users in GCC, GCC-High and DoD", and Copilot's ability to analyse structured Excel data is impacted until Edit with Copilot in Excel is released in those clouds. The same page lists Copilot in Outlook as available in DoD, except that Schedule with Copilot and Themes by Copilot are not yet available. The roadmap lists the web platform without the Basic qualification, so both are reported here.

The [Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) defines Microsoft 365 Copilot (Basic) as users without the Copilot add-on who have access to Copilot inside apps such as Word or Excel, and says chat experiences in Microsoft 365 apps vary depending on tenant configuration and licence.

The roadmap item is **Rolling out**, in **General Availability**, with a target of November CY2025, for DoD. It still shows Rolling out a year after that target.

## Why it matters

This puts a generative AI chat inside the Office apps of DoD users, including users the organisation has not bought Microsoft 365 Copilot for. Microsoft has not stated whether the pane appears without an administrator acting, so plan on the basis that eligible users may see it, and decide before they ask.

For DoD tenants the questions are where prompts go, what content users can feed the pane, and why two colleagues see different Copilot experiences. Microsoft's [government cloud overview](https://learn.microsoft.com/copilot/plan/gov-overview) says prompts, responses and generated content stay in the government cloud and that Copilot inherits the security and compliance controls of the underlying environment. The app-side switch Microsoft documents for Word, Excel, PowerPoint, Outlook and OneNote is a broad privacy policy that also removes other features.

## Risk assessment

**Data exposure**
- Basic users bring work content to the pane by uploading it or working with open content; the [overview](https://learn.microsoft.com/copilot/plan/copilot-overview) says Basic users can't use organisational data via Microsoft Graph in Copilot Chat. When Work IQ is on, Premium responses are grounded in web data and organisational data through Microsoft Graph and Work IQ; when it is off, responses are not grounded in Microsoft Graph or Work IQ.
- Basic responses are grounded in web data, and the service description says web grounding isn't enabled by default for government clouds, so Basic users in a tenant that has not enabled it may get weaker answers.

**Security & identity**
- Microsoft states that Copilot Chat (Basic), Microsoft 365 Copilot (Basic) and Microsoft 365 Copilot (Premium) are protected by Enterprise Data Protection when users sign in with Microsoft Entra accounts.
- The government cloud overview says prompts, responses and generated content stay in the government cloud.

**Autonomy & actions**
- No change described: the roadmap item describes a chat pane that answers user prompts. The service description lists Edit with Copilot in Word, Excel, PowerPoint and OneNote as not currently available in DoD.

**Change & support**
- Basic users in DoD do not get the pane in the Word, Excel, PowerPoint and OneNote web apps, according to the service description, while the roadmap lists web. Expect tickets from users who see it on desktop but not in the browser.
- Blocking the Copilot app in Integrated Apps removes Copilot Chat in Outlook for every user in scope, Microsoft 365 Copilot licence holders included.

## Cost and licensing

**Licence.** The roadmap item says the pane is available to Copilot Chat users with a Microsoft 365 licence and to Microsoft 365 Copilot licensed users. The [Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) calls Copilot Chat (Basic) the standalone baseline experience included with eligible Microsoft 365 licences, and says Microsoft 365 Copilot (Basic) users don't have the add-on but can use Copilot in Word, Excel, PowerPoint and OneNote. It notes that some features are subject to fair use limits.

**Premium add-on.** The [License options](https://learn.microsoft.com/copilot/plan/copilot-license-options) page says Microsoft Copilot is available as an add-on in GCC, GCC High and DoD for listed plans, including Microsoft 365 G5, G3 and F1 and Office 365 G5, G3, G1 and F3. The add-on gives the full in-app experience grounded in organisational data when Work IQ is on; the roadmap item does not make it a condition for the pane.

**Indirect costs.** Admin time to decide who gets the pane, and help desk time for the web-app gap for Basic users.

## Scope

- **Users:** Copilot Chat users with a Microsoft 365 licence and Microsoft 365 Copilot licensed users (roadmap item).
- **Cloud:** DoD, as the roadmap record lists it.
- **Platforms:** Android, desktop, iOS, Mac and web (roadmap item). The service description says Copilot Chat is currently not available in the web apps for Microsoft 365 Copilot (Basic) users in DoD.
- **Apps:** Word, Excel, PowerPoint, OneNote and Outlook. In Outlook, Copilot Chat is provided by the Copilot app, which is managed in Integrated Apps.
- **Roles:** the AI Administrator role manages Copilot and AI features without Global Administrator permissions; the Integrated Apps controls are documented for Global Administrators.

## Governance guidance

### Before rollout
- Decide whether Copilot Chat in the Office apps is for every user with an eligible Microsoft 365 licence or only for Microsoft 365 Copilot licence holders.
- Check whether *Allow the use of connected experiences in Office that analyze content* is already disabled in Group Policy or Cloud Policy, because that removes Copilot from Word, Excel, PowerPoint, Outlook and OneNote.
- Take stock of who holds a Microsoft 365 Copilot licence in Microsoft 365 admin center > Users > Active users, since the licence decides Basic or Premium.
- Decide whether the Copilot app (Copilot Chat in Outlook) should be available to all users or only to a group of licensed users in Integrated Apps.

### At rollout
- Set the Copilot app's availability in Integrated Apps to **Specific users/group in the organization can install** if only licensed users should have Copilot Chat in Outlook. This availability setting does not affect administrator-deployed apps; previous administrator deployments are still honoured.
- Tell help desk staff that Basic users in DoD get the pane in desktop and mobile apps but not in the Word, Excel, PowerPoint and OneNote web apps.
- Tell users to sign in with their work account so Enterprise Data Protection applies.

### After rollout
- Re-check the Copilot service description's DoD column for changes to the web-app and Excel qualifications.
- Review licence assignments where Basic users ask for automatic organisational-data grounding through Microsoft Graph and Work IQ; Premium supports this when Work IQ is on.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Copilot features in Word, Excel, PowerPoint, Outlook and OneNote (connected experiences that analyse content)</strong><br><small>User</small><br><small class="controls__note">2=Disabled. Also turns off other connected experiences that analyse content. Can be set through Cloud Policy too.</small></td><td data-label="Admin UI"><strong>Group Policy Management</strong><br>User Configuration › Policies › Administrative Templates › Microsoft Office 2016 › Privacy › Trust Center › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry: HKEY_CURRENT_USER\Software\Policies\Microsoft\office\16.0\common\privacy &quot;usercontentdisabled&quot;=dword:00000002</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the Copilot app (Copilot Chat in Outlook and the Microsoft Copilot app) is blocked for the whole organisation</strong><br><small>Tenant</small><br><small class="controls__note">Global Administrator. Blocks for licensed users too; affects Outlook and the Microsoft Copilot app, not Teams.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Integrated Apps › Available Apps › app › Block app <a href="https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users can self-install and use the Copilot app (Copilot Chat in Outlook)</strong><br><small>Group</small><br><small class="controls__note">Global Administrator. Recommended for a group of only licensed users. This availability setting does not affect administrator-deployed apps; previous administrator deployments are still honoured.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Integrated Apps › Available Apps › app › Users › Specific users/group in the organization can install <a href="https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users hold a Microsoft 365 Copilot licence (Premium rather than Basic experience)</strong><br><small>User</small><br><small class="controls__note">Decides Premium versus Basic; it does not remove the Basic pane from users without the add-on.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The connected-experiences policy is broad: it removes Copilot from Word, Excel, PowerPoint, Outlook and OneNote on current versions for Windows, Mac, iOS and Android, together with other features that analyse content such as PowerPoint Designer and Translator. If the policy is not configured, these experiences are available.

In Integrated Apps, the Copilot app settings apply to both the Microsoft Copilot and Copilot Chat apps, and blocking the app is tenant-wide, including for Microsoft 365 Copilot licence holders. The Integrated Apps controls affect Outlook and the Microsoft Copilot app, not Teams, and are documented for Global Administrators. The [Manage Copilot Chat](https://learn.microsoft.com/copilot/manage/manage-copilot-chat#block-users-from-using-copilot-chat) page disagrees: its Block users from using Copilot Chat section says Integrated Apps blocking also blocks Teams.

Microsoft Graph Tenant Configuration Management (preview) lists a [copilotChatSidePane resource](https://learn.microsoft.com/graph/utcm-copilot-resources#copilotchatsidepane-resource-type) that shows or hides Copilot Chat entry points in Microsoft 365 apps for users without a Microsoft 365 Copilot license; it does not apply to licensed users, and AI Administrator is the least-privileged role for remediation and applyOnce.

## Open questions

- When will Copilot Chat reach the Word, Excel, PowerPoint and OneNote web apps for Microsoft 365 Copilot (Basic) users in DoD? Watch the service description's feature availability table.
- Does the pane appear for eligible DoD users without an administrator acting, or does it depend on a tenant setting? Watch Message center and the Copilot overview.
- Is the copilotChatSidePane setting in Tenant Configuration Management available to DoD tenants, and where does it appear in the admin centre? Watch the Tenant Configuration Management documentation.
- When will Edit with Copilot in Excel reach DoD, ending the stated limit on analysing structured Excel data? Watch the service description.

<!-- rationale
risk: Medium. A generative AI chat reaches the everyday Office apps of DoD users, including users without the Copilot add-on; it stays in the government cloud, but the documented app-side switch also removes other Office features.
cost: Low. The roadmap item makes the pane available to Copilot Chat users with a Microsoft 365 licence; the Microsoft 365 Copilot add-on is needed only for the Premium experience. The known cost is admin and help desk time.
impact: High. Every DoD user with an eligible Microsoft 365 licence is in scope across desktop, Mac, mobile and web, and Basic and Premium users see different experiences.
-->

<!-- verifier-findings (2026-12-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Open questions: copilotChatSidePane availability to DoD; Governance controls: TCM paragraph / availability: Whether the copilotChatSidePane setting in Tenant Configuration Management is available to DoD tenants remains an open question. | Found: TCM as a service is available only in the global service, not in national clouds. | Fix: Remove the DoD-availability question from Open questions. Add to the existing Tenant Configuration Management paragraph: 'Tenant Configuration Management is available only in the global service, not in national clouds, so this TCM control is not available to DoD tenants.' Cite https://learn.microsoft.com/graph/unified-tenant-configuration-management-concept-overview. Do not imply that this establishes availability of the underlying Cloud Policy setting in DoD. | Source: https://learn.microsoft.com/graph/unified-tenant-configuration-management-concept-overview
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] licensing.notes; Cost and licensing: Premium add-on; sources / licensing: The licensing page lists Microsoft 365 G5, G3 and F1 and Office 365 G5, G3, G1 and F3 as government prerequisite plans. | Found: | Microsoft 365 | Microsoft 365 G5Microsoft 365 G3Microsoft 365 F1 | | Office 365 | Office 365 G5Office 365 G3Office 365 G1Office 365 F3 | | Fix: The search excerpt retains the plan table, but the fetched page now permits broader purchasing. Replace the listed-plan wording in licensing.notes and Premium add-on with: 'Microsoft Copilot is available as an add-on for eligible US Government Microsoft 365 subscription plans. Microsoft also says Microsoft 365 Copilot can be purchased without a qualifying Microsoft 365 subscription; users need licences for the Microsoft 365 apps and services where they plan to use it.' Cite https://learn.microsoft.com/copilot/plan/copilot-license-options and rename that source 'What you need to use Microsoft Copilot'. Preserve the Work IQ qualification and the roadmap's baseline entitlement. | Source: https://learn.microsoft.com/copilot/plan/copilot-license-options#microsoft-copilot-licenses
-->
