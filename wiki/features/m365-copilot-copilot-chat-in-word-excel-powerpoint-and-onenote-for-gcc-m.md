---
title: "Microsoft Copilot Chat: side pane in Word, Excel, PowerPoint and OneNote for GCC users"
slug: "m365-copilot-copilot-chat-in-word-excel-powerpoint-and-onenote-for-gcc-m"
roadmapId: 502854
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Copilot Chat opens from a side pane in Word, Excel, PowerPoint and OneNote for GCC users with a Microsoft 365 licence or a Microsoft 365 Copilot licence. Decide who should have it and how unlicensed users are handled."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["GCC"]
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
  notes: "The roadmap item says the pane is available to Copilot Chat users with a Microsoft 365 licence and to Microsoft 365 Copilot licensed users. Microsoft 365 Copilot is an add-on in GCC for plans including Microsoft 365 G3 and G5 (License options page)."
audiences: ["m365-admin","security","service-owner","change-adoption"]
tags: ["copilot-chat","m365-copilot","word","excel","powerpoint","onenote","microsoft-365-apps","unlicensed-users","web-grounding","cloud-policy","licensing","gcc"]
sources:
  - title: "Microsoft 365 Roadmap 502854"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=502854"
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
  - title: "Use policy settings to manage privacy controls for Microsoft 365 Apps for enterprise"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    kind: "learn"
  - title: "Supported Copilot resources for Tenant Configuration Management (preview)"
    url: "https://learn.microsoft.com/graph/utcm-copilot-resources"
    kind: "learn"
  - title: "Manage Copilot Chat"
    url: "https://learn.microsoft.com/copilot/manage/manage-copilot-chat"
    kind: "learn"
  - title: "Which users hold a Microsoft 365 Copilot licence (Premium rather than Basic experience) (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a Microsoft 365 Copilot licence (Premium rather than Basic experience) (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoft.graph.users.actions/set-mguserlicense"
    kind: "learn"
videos: []
related: ["m365-copilot-access-copilot-chat-in-your-m365-apps","m365-copilot-edit-with-copilot-in-excel-web-win32-mac-gcc","word-copilot-edit-mode-is-available-to-users-in-office-365-gcc","m365-copilot-m365-admin-center-usage-reports-copilot-chat-for-gcc-gcc-high-and-dod","cloud-policy"]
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
    note: "2=Disabled. Also turns off other connected experiences that analyse content. Can be set through Cloud Policy too. Copilot effect stated for most current app versions on Windows, Mac, iOS and Android."
  - governs: "Which users hold a Microsoft 365 Copilot licence (Premium rather than Basic experience)"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId <user-id> -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/powershell/module/microsoft.graph.users.actions/set-mguserlicense"
    note: "Decides Premium versus Basic; it does not remove the Basic pane from unlicensed users."
confidence: "medium"
created: "2026-11-28"
updated: "2026-11-28"
roadmapModified: "2026-04-24T22:00:04"
changes:
  - date: "2026-11-28"
    note: "New briefing: Copilot Chat side pane in Word, Excel, PowerPoint and OneNote for GCC, with the web-app gap for Basic users and the documented app-side controls."
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 54 statements not yet confirmed"
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 52 statements not yet confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 59 statements not yet confirmed"
  - date: "2026-12-13"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 60 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 60 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-17"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 60
  confirmed: 60
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "03d7c5665f199000d49b8b23e831b5e7"
---

## What's changing

Users in the Government Community Cloud (GCC) can open Copilot Chat from a side pane in Word, Excel, PowerPoint and OneNote. The roadmap item says this is available to Copilot Chat users with a Microsoft 365 licence and to users with a Microsoft 365 Copilot licence, and lists desktop, Mac, web, iOS and Android.

Microsoft's [Copilot service description](https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot#feature-availability) lists Copilot Chat in Word, Excel, PowerPoint and OneNote as available in GCC for Microsoft 365 Copilot (Basic) and Microsoft 365 Copilot (Premium) users, with two qualifications: Copilot Chat "is currently not available in Web apps for M365 Copilot (Basic) users in GCC, GCC-High and DoD", and Copilot's ability to analyse structured Excel data is impacted until Edit with Copilot in Excel is released in those clouds. The roadmap lists the web platform without that qualification, so both are reported here.

The [Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) defines Microsoft 365 Copilot (Basic) as users without the Copilot add-on who have access to Copilot inside apps such as Word or Excel, without full chat integration. It also describes a Copilot Chat (Basic) tier whose users don't have access to Copilot in Word, Excel, PowerPoint and OneNote, and says chat experiences in Microsoft 365 apps vary by tenant configuration and licence. Microsoft does not say which GCC plans fall into which Basic tier.

The roadmap item is **Launched**, in **General Availability**, with a target of November CY2025, for GCC.

## Why it matters

This puts a generative AI chat inside the everyday Office apps of GCC users, including users the organisation has not bought Microsoft 365 Copilot for. Microsoft has not stated what happens on arrival in a tenant where no administrator acts, so plan on the basis that eligible users may see the pane, and decide before they ask.

For government tenants the questions are where prompts go, what content users can feed the pane, and why two colleagues see different Copilot experiences. Microsoft's [government cloud overview](https://learn.microsoft.com/copilot/plan/gov-overview) says prompts, responses and generated content stay in the government cloud and that Copilot inherits the environment's security and compliance controls. The app-side controls are uneven: the documented policy that removes Copilot from these apps also removes other features.

## Risk assessment

**Data exposure**
- Basic users supply work content by uploading it or working with open content; the [overview](https://learn.microsoft.com/copilot/plan/copilot-overview) says Basic users can't use organisational data via Microsoft Graph in Copilot Chat. Premium users' responses use organisational data through Microsoft Graph and Work IQ.
- Basic responses are grounded in web data, and the service description says web grounding isn't enabled by default for government clouds, which matters for Basic users whose answers rest on web data.

**Security & identity**
- Microsoft states that Copilot Chat (Basic), Microsoft 365 Copilot (Basic) and Microsoft 365 Copilot (Premium) are protected by Enterprise Data Protection when users sign in with Microsoft Entra accounts.
- The government cloud overview says prompts, responses and generated content stay in the government cloud.

**Autonomy & actions**
- No change described: the roadmap item describes a chat pane that responds to user prompts. Edit with Copilot is a separate roadmap item (see [/features/m365-copilot-edit-with-copilot-in-excel-web-win32-mac-gcc/](/features/m365-copilot-edit-with-copilot-in-excel-web-win32-mac-gcc/)).

**Change & support**
- Basic users in GCC do not get the pane in the web apps, according to the service description, while the roadmap lists web. Expect tickets from users who see it on desktop but not in the browser.
- Some features are subject to fair use limits, which the overview applies to every tier.

## Cost and licensing

**Licence.** The roadmap item says the pane is available to Copilot Chat users with a Microsoft 365 licence and to Microsoft 365 Copilot licensed users. The [Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) calls Copilot Chat (Basic) the baseline experience included with eligible Microsoft 365 licences.

**Premium add-on.** The [License options](https://learn.microsoft.com/copilot/plan/copilot-license-options) page says Microsoft Copilot is available as an add-on in GCC, GCC High and DoD for listed plans, including Microsoft 365 G5, G3 and F1 and Office 365 G5, G3, G1 and F3. The add-on gives the full in-app experience grounded in organisational data; it is not needed for the Basic pane.

**Meter.** No meter is documented for the side pane itself at the time of writing (November 2026).

**Indirect costs.** Admin time to decide who gets the pane and to brief the help desk on the web-app gap for Basic users.

## Scope

- **Users:** Copilot Chat users with a Microsoft 365 licence and Microsoft 365 Copilot licensed users (roadmap item).
- **Cloud:** GCC, as the roadmap record lists it.
- **Platforms:** Android, desktop, iOS, Mac and web (roadmap item). The service description says Copilot Chat is currently not available in the web apps for Microsoft 365 Copilot (Basic) users in GCC.
- **Apps:** Word, Excel, PowerPoint and OneNote.
- **Out of scope:** Copilot Chat in Outlook and the Microsoft Copilot app, which are managed through Integrated Apps.

## Governance guidance

### Before rollout
- Decide whether Copilot Chat in the Office apps is for every user with an eligible Microsoft 365 licence or only for Microsoft 365 Copilot licence holders.
- Check whether *Allow the use of connected experiences in Office that analyze content* is already disabled in Group Policy or Cloud Policy, because that removes Copilot from Word, Excel, PowerPoint, Outlook and OneNote.
- Take stock of who holds a Microsoft 365 Copilot licence in Microsoft 365 admin center > Users > Active users, since the licence decides Basic or Premium.

### At rollout
- Tell help desk staff that Basic users in GCC get the pane in desktop and mobile apps but not in the web apps, per the service description.
- Tell users to sign in with their work account so Enterprise Data Protection applies.

### After rollout
- Re-check the Copilot service description's GCC column for changes to the web-app and Excel qualifications.
- Review licence assignments where Basic users ask for organisational-data answers that only Premium provides.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Copilot features in Word, Excel, PowerPoint, Outlook and OneNote (connected experiences that analyse content)</strong><br><small>User</small><br><small class="controls__note">2=Disabled. Also turns off other connected experiences that analyse content. Can be set through Cloud Policy too. Copilot effect stated for most current app versions on Windows, Mac, iOS and Android.</small></td><td data-label="Admin UI"><strong>Group Policy Management</strong><br>User Configuration › Policies › Administrative Templates › Microsoft Office 2016 › Privacy › Trust Center › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry: HKEY_CURRENT_USER\Software\Policies\Microsoft\office\16.0\common\privacy &quot;usercontentdisabled&quot;=dword:00000002</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which users hold a Microsoft 365 Copilot licence (Premium rather than Basic experience)</strong><br><small>User</small><br><small class="controls__note">Decides Premium versus Basic; it does not remove the Basic pane from unlicensed users.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId &lt;user-id&gt; -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/powershell/module/microsoft.graph.users.actions/set-mguserlicense" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- Microsoft documents a **Copilot Chat side pane** Office Cloud Policy setting that shows or hides Copilot Chat entry points in Microsoft 365 apps for users without a Microsoft 365 Copilot licence and does not apply to licensed users ([Tenant Configuration Management reference, preview](https://learn.microsoft.com/graph/utcm-copilot-resources#copilotchatsidepane-resource-type)). That page does not mention government clouds, so confirm the setting is offered in your GCC tenant before relying on it.
- The connected-experiences policy is a broader alternative: it also turns off other connected experiences that analyse content, and the privacy page says its effect on Copilot applies to the most current app versions on Windows, Mac, iOS and Android. If the policy is not configured, those experiences are available.
- Blocking the Copilot app in Integrated Apps blocks Copilot in the Microsoft Copilot app, Teams, Outlook and Copilot Chat on the web, as [Manage Copilot Chat](https://learn.microsoft.com/copilot/manage/manage-copilot-chat) describes it; that page does not list Word, Excel, PowerPoint or OneNote.

## Open questions

- Is the Copilot Chat side pane Cloud Policy setting for unlicensed users available in GCC tenants? Watch the Tenant Configuration Management reference and Message center.
- When will Copilot Chat reach the web apps for Microsoft 365 Copilot (Basic) users in GCC? Watch the service description's feature availability notes.
- Which GCC plans give the Microsoft 365 Copilot (Basic) in-app experience rather than Copilot Chat (Basic) without it? Watch the Copilot overview.
- What does the pane show in a GCC tenant where no administrator has acted? Watch Message center.

<!-- rationale
risk: Medium. Users without a Copilot licence can bring open or uploaded content into a chat pane; Enterprise Data Protection applies and the chat stays in the government cloud, but the documented app-side off switch is a broad privacy policy.
cost: Low. The roadmap item makes the pane available to users with a Microsoft 365 licence; the Microsoft 365 Copilot add-on only adds the Premium experience. The cost shown by the sources is admin and support time.
impact: High. The pane sits inside the four Office apps most users open every day, for licensed and unlicensed users alike.
-->

<!-- verifier-findings (2026-12-17, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Data exposure; Cost and licensing: Premium add-on / behaviour: Premium responses use organizational data through Microsoft Graph and Work IQ. | Found: Microsoft 365 Copilot (Premium) uses both web and organizational data via Microsoft Graph and Work IQ, and pulls information automatically. ... When Work IQ is off, Copilot responses aren't grounded in Microsoft Graph and Work IQ. | Fix: Replace the Premium grounding sentence in Risk assessment with 'Premium supports organizational-data grounding through Microsoft Graph and Work IQ when Work IQ is on; turning Work IQ off removes that grounding.' Add 'when Work IQ is on' to the grounding statement in Cost and licensing. The overview's comparison supports the general statement, but its detailed Premium section qualifies it. | Source: https://learn.microsoft.com/copilot/plan/copilot-overview
- [supported, minor] Risk assessment: Autonomy & actions / behaviour: Edit with Copilot in Excel is a separate roadmap change from this side-pane item. | Found: Edit with Copilot in Excel to enhance your productivity (formerly Agent Mode) [Windows, Web, Mac] ... Roadmap IDs: 542182, 527835 | Fix: Cite https://learn.microsoft.com/copilot/improve/release-notes#march-10,-2026 after 'Edit with Copilot is a separate roadmap item' and add that URL to sources; the linked wiki briefing is not Microsoft evidence. | Source: https://learn.microsoft.com/copilot/improve/release-notes#march-10,-2026
- [supported, minor] front matter: licensing.notes; Cost and licensing: Premium add-on / licensing: Microsoft Copilot is offered as an add-on in GCC, GCC High and DoD for the listed government plans. | Found: Microsoft Copilot is available as an add-on in Government Community Cloud (GCC), Government Community Cloud High (GCC High), and Department of Defense (DoD) environments for the following plans. | Fix: Add to the Premium add-on paragraph: 'The current License options page also says Microsoft 365 Copilot can be purchased without a qualifying Microsoft 365 subscription; available experiences depend on the user's Microsoft 365 apps and services license.' Cite https://learn.microsoft.com/copilot/plan/copilot-license-options. Search excerpts retain the government plan list, while the fetched page now gives the broader purchasing guidance. | Source: https://learn.microsoft.com/copilot/plan/copilot-license-options#microsoft-copilot-licenses
-->
