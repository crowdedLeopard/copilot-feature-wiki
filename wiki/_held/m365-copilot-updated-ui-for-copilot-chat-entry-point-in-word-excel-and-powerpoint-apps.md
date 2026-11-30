---
title: "Word, Excel and PowerPoint: Copilot Chat entry point moves from the ribbon to the document canvas"
slug: "m365-copilot-updated-ui-for-copilot-chat-entry-point-in-word-excel-and-powerpoint-apps"
roadmapId: 533043
topic: "m365-copilot"
products: ["Excel","PowerPoint","Word","Microsoft Copilot (Microsoft 365)"]
summary: "The button that opens Copilot Chat in Word, Excel and PowerPoint moves off the ribbon onto the document canvas for users eligible for Copilot Chat. No setting changes; tell users and the help desk where the button has gone."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","iOS","Mac","Web"]
targetDate: "December CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "high"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's service description lists Copilot Chat in Word, Excel, PowerPoint and OneNote as available for Microsoft 365 Copilot (Basic) and Microsoft 365 Copilot (Premium) users. Nothing specific to the new entry point is published."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["copilot-chat","word","excel","powerpoint","microsoft-365-apps","user-experience","group-policy","privacy"]
sources:
  - title: "Microsoft 365 Roadmap 533043"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=533043"
    kind: "roadmap"
  - title: "Microsoft Copilot - Service Descriptions"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Use policy settings to manage privacy controls for Microsoft 365 Apps for enterprise"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Manage Copilot Chat"
    url: "https://learn.microsoft.com/copilot/manage"
    kind: "learn"
  - title: "Pin Microsoft Copilot Chat in the Microsoft 365 apps"
    url: "https://learn.microsoft.com/copilot/implement/pin-copilot-chat-navbar"
    kind: "learn"
  - title: "Microsoft Copilot Chat usage report"
    url: "https://learn.microsoft.com/microsoft-365/admin/activity-reports/microsoft-copilot-usage"
    kind: "learn"
videos: []
related: ["m365-copilot-access-copilot-chat-in-your-m365-apps","outlook-new-copilot-entry-point-in-classic-outlook","m365-copilot-researcher-is-in-microsoft-word","group-policy","cloud-policy"]
controls:
  - governs: "Whether Copilot features, Copilot Chat in Word, Excel and PowerPoint included, are available on Windows devices"
    scope: "user"
    ui:
      surface: "Group Policy Management"
      path: "User Configuration > Policies > Administrative Templates > Microsoft Office 2016 > Privacy > Trust Center > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    api:
      kind: "other"
      call: "HKEY_CURRENT_USER\\Software\\Policies\\Microsoft\\office\\16.0\\common\\privacy \"usercontentdisabled\"=dword:00000002"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    note: "Registry value 2 disables the setting. Turns off Copilot features in these apps, not only the button. Mac, iOS and Android have their own privacy control pages."
  - governs: "Whether the Copilot Chat button sits on the ribbon or the document canvas"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin setting for the entry point's position at the time of writing (November 2026)."
confidence: "medium"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2026-08-19T22:58:06"
changes:
  - date: "2026-11-30"
    note: "New briefing: Copilot Chat button moves from the ribbon to the canvas in Word, Excel and PowerPoint; covers licensing and the connected experiences policy."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 38 statements contradicted, 4 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 38
  confirmed: 34
  unconfirmed: 4
  contradicted: 0
  attempts: 1
  hash: "6b0a9732c5eb47a39dd543ec4319a928"
---

## What's changing

Microsoft is moving the button that opens Copilot Chat in Word, Excel and PowerPoint out of the app ribbon and onto the app canvas, the area that holds the document, workbook or presentation. The roadmap item says the aim is discoverability and use "within the context of the file".

The roadmap item states the update applies to Microsoft 365 users of Word, Excel and PowerPoint who are eligible for Copilot Chat, across web, mobile and desktop. Microsoft Learn does not describe the new entry point yet, so what follows about its behaviour is the roadmap's description: the button changes position, and nothing in the record says Copilot Chat itself gains new data access or actions.

The roadmap item is **Launched**, with a target of December CY2025, in the General Availability and Targeted Release phases. It lists the Worldwide (Standard Multi-Tenant) cloud and the Desktop, iOS, Mac and Web platforms. No Message Center post was supplied with this item.

## Why it matters

This is a support and communication change, not a data change. Users who are used to opening Copilot Chat from the ribbon will find the button gone from there and a new one on the document itself, and expect help desk calls asking where Copilot went or why a button now sits over the page. Training material and screenshots that show the ribbon button go out of date.

If nobody acts, the new placement reaches eligible users anyway, because the roadmap item describes it as applying to them. Administrators who want Copilot features off in these apps already have a documented route, the connected experiences policy, and the roadmap item describes no change to it.

## Risk assessment

**Data exposure**
- No change: the roadmap item describes a new position for the button, and no source says Copilot Chat reads anything new as a result.

**Security & identity**
- No change: the item does not alter sign-in or the account Copilot Chat uses.

**Autonomy & actions**
- No change: the item adds no actions. Placing the button on the canvas may lead more users to open Copilot Chat, which is the stated purpose.

**Change & support**
- The button leaves the ribbon on web, mobile and desktop, so how-to guides and screenshots that point to the ribbon become wrong.
- Microsoft Learn documents no admin setting to keep the button on the ribbon at the time of writing (November 2026), so the placement is not something an administrator can choose.

## Cost and licensing

- **Licence:** Microsoft's [service description](https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot) lists Copilot Chat in Word, Excel, PowerPoint and OneNote as available for Microsoft 365 Copilot (Basic) and Microsoft 365 Copilot (Premium) users. The [Microsoft Copilot overview](https://learn.microsoft.com/copilot/plan/copilot-overview) describes Basic users as those without the Microsoft 365 Copilot add-on licence who can use Copilot in Word, Excel, PowerPoint and OneNote, and Copilot Chat (Basic) users as having no access to Copilot in those apps.
- **Meter:** none is published for the new entry point.
- **Indirect costs:** help desk time and updates to training material.
- **Not yet published:** any licensing or pricing specific to the new entry point.

## Scope

- **Users:** Microsoft 365 users of Word, Excel and PowerPoint who are eligible for Copilot Chat, as the roadmap item states.
- **Platforms:** the record lists Desktop, iOS, Mac and Web; the description says web, mobile and desktop.
- **Clouds:** Worldwide (Standard Multi-Tenant) is the only cloud the record lists.
- **Release phase:** General Availability and Targeted Release.
- **Roles:** creating Cloud Policy settings for Microsoft 365 apps requires the Office Apps admin role, according to the [Copilot settings page](https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center).

## Governance guidance

### Before rollout
- Tell help desk staff that the Copilot Chat button in Word, Excel and PowerPoint now sits on the document canvas rather than the ribbon.
- Replace screenshots of the ribbon button in internal Copilot training and how-to pages.
- Confirm whether the organisation wants Copilot features in these apps at all; if not, plan the connected experiences policy in the controls table rather than looking for a ribbon setting.

### At rollout
- Send a short note to Copilot Chat users showing the new button position in each of the three apps.
- Check on a Windows device in each update channel you run whether the new placement has arrived before you send the note.

### After rollout
- Review help desk tickets about a missing Copilot button and point callers to the canvas.
- Compare Copilot Chat activity in Word, Excel and PowerPoint in the [Microsoft Copilot Chat usage report](https://learn.microsoft.com/microsoft-365/admin/activity-reports/microsoft-copilot-usage) before and after the change.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot features, Copilot Chat in Word, Excel and PowerPoint included, are available on Windows devices</strong><br><small>User</small><br><small class="controls__note">Registry value 2 disables the setting. Turns off Copilot features in these apps, not only the button. Mac, iOS and Android have their own privacy control pages.</small></td><td data-label="Admin UI"><strong>Group Policy Management</strong><br>User Configuration › Policies › Administrative Templates › Microsoft Office 2016 › Privacy › Trust Center › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>HKEY_CURRENT_USER\Software\Policies\Microsoft\office\16.0\common\privacy &quot;usercontentdisabled&quot;=dword:00000002</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the Copilot Chat button sits on the ribbon or the document canvas</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin setting for the entry point's position at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- **The connected experiences policy governs Copilot features, not the button's position.** Microsoft's Copilot privacy page says that turning off connected experiences that analyse content makes Copilot features unavailable in Excel, OneNote, Outlook, PowerPoint and Word on Windows, Mac, iOS or Android devices. The page does not list the web apps. If the policy is not configured, these connected experiences are available to users. The same setting can be applied through Cloud Policy, which needs the Office Apps admin role.
- **Blocking the Copilot app in Integrated Apps is not documented as covering these apps.** Microsoft's Manage Copilot Chat page says that block covers the Microsoft Copilot app, Teams, Outlook and Copilot Chat on the web; it does not list Word, Excel or PowerPoint.
- **Pin Microsoft Copilot Chat** governs pinning in the navigation bar of Microsoft 365 apps such as Teams and Outlook. Its page does not mention the entry point in Word, Excel or PowerPoint.

## Open questions

- Will Microsoft offer an admin setting to keep the Copilot Chat button on the ribbon in Word, Excel and PowerPoint? Watch the Microsoft 365 Copilot release notes and Message center.
- Does the connected experiences policy for Office for the web remove the new canvas button in Word, Excel and PowerPoint on the web? Watch the Office for the web privacy controls page.
- Which minimum app versions on Windows, Mac and iOS carry the new placement? Watch the Microsoft 365 Copilot release notes.

<!-- rationale
risk: Low. The roadmap item describes a change to where the Copilot Chat button sits, not to what Copilot Chat can read or do, so existing data boundaries and controls are unchanged.
cost: Low. The only cost the sources show is help desk and communication time; Copilot Chat in these apps is available to Microsoft 365 Copilot (Basic) and (Premium) users, and no separate charge is published for the redesign.
impact: High. Every user eligible for Copilot Chat in Word, Excel and PowerPoint, on web, mobile and desktop, sees the button in a new place.
-->

<!-- verifier-findings (2026-11-30, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters; Risk assessment: Data exposure; rationale: risk / behaviour: The redesign leaves Copilot Chat's data access and existing data boundaries unchanged. | Found: Searched: Copilot Chat Word Excel PowerPoint canvas ribbon entry point admin policy position 533043. Read the roadmap record and microsoft-365-copilot-privacy; they do not explicitly establish data-access invariance for this redesign. | Fix: Replace 'not a data change', the categorical data-exposure 'No change', and the rationale's guarantee about unchanged data boundaries with: 'The roadmap describes a button relocation and does not describe any new data access.' Retain the low-risk assessment as the wiki's judgement.
- [unsupported, major] Risk assessment: Security & identity / behaviour: The update does not alter sign-in or the account Copilot Chat uses. | Found: Searched: "Copilot Chat" "entry point" "sign-in" "actions". Read the roadmap, copilot/manage and copilot-overview; none states how this particular redesign affects sign-in or account selection. | Fix: Replace the bullet with: 'The roadmap item does not describe changes to sign-in or account selection.'
- [unsupported, major] Risk assessment: Autonomy & actions; rationale: risk / behaviour: The redesign adds no actions and leaves what Copilot Chat can do unchanged. | Found: Searched: "Copilot Chat" "entry point" "sign-in" "actions"; Copilot Chat Word Excel PowerPoint canvas ribbon entry point admin policy position 533043. Read the record and Copilot overview; no feature-specific statement guarantees unchanged actions. | Fix: Replace 'No change: the item adds no actions' with 'The roadmap item does not describe new actions.' In the risk rationale, replace 'not to what Copilot Chat can read or do' with 'and does not describe new data access or actions'.
- [unsupported, major] summary; rationale: risk / behaviour: No settings or existing controls change with the redesign. | Found: Searched: "Copilot Chat" "ribbon" "policy"; "Copilot Chat" "position" "policy" Word Excel PowerPoint Graph. Read the roadmap, configure-copilot-admin-center and manage-privacy-controls; they do not state that this redesign leaves all settings unchanged. | Fix: Replace 'No setting changes' in the summary with 'The roadmap describes no administrator configuration step'. Remove 'and controls are unchanged' from the risk rationale. Keep the separately supported description of the existing connected-experiences control.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].governs and note; Why it matters; Governance controls: connected experiences paragraph / applicability: Disabling connected experiences that analyze content makes Copilot features unavailable in Word, Excel and PowerPoint on Windows, rather than only controlling the button. | Found: If you turn off connected experiences that analyze your content on devices in your organization, Microsoft Copilot features won't be available ... This applies to when you're running the most current version of these apps on Windows, Mac, iOS, or Android devices. | Fix: Add 'Applies when running the most current version of these apps' to controls[0].note and the corresponding Governance controls paragraph, retaining the existing Windows scope. The cited Copilot privacy page qualifies its statement this way. | Source: https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy
- [supported, minor] Governance guidance: After rollout, usage report / behaviour: The Copilot Chat usage report can compare activity in Word, Excel and PowerPoint. | Found: The report currently supports only users without a Microsoft Copilot license who interact with Copilot Chat in Teams, Outlook, m365.cloud.microsoft/chat, Microsoft Copilot (app), Microsoft Edge, Word, Excel, PowerPoint, and OneNote. | Fix: Replace the checklist sentence with: 'Compare Copilot Chat activity in Word, Excel and PowerPoint for users without a Microsoft Copilot licence in the Microsoft Copilot Chat usage report before and after the change.' Keep the existing report link; its scope excludes licensed users. | Source: https://learn.microsoft.com/microsoft-365/admin/activity-reports/microsoft-copilot-usage
-->
