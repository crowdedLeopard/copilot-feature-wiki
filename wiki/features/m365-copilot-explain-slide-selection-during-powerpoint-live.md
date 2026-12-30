---
title: "PowerPoint Live: Copilot explains slide text that attendees select during a meeting"
slug: "m365-copilot-explain-slide-selection-during-powerpoint-live"
roadmapId: 557256
topic: "m365-copilot"
products: ["PowerPoint","Microsoft Copilot (Microsoft 365)"]
summary: "Attendees in PowerPoint Live meetings on Windows can select slide text and have Copilot explain it in a side pane. It has launched; no admin switch specific to it is documented, so tell presenters their slide text can be put to Copilot."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "June CY2026"
previewDate: null
risk: "low"
cost: "medium"
impact: "medium"
defaultState: "user-opt-in"
action: "prepare"
licensing:
  model: "add-on"
  notes: "Microsoft's release notes list the feature as \"Explain slide selection during PowerPoint Live with Microsoft 365 Copilot\"; Microsoft 365 Copilot is an add-on plan with licensing prerequisites. The licensing-options page also says Microsoft Copilot is available with Microsoft 365 E7 or as an add-on. Whether users without the add-on also get it is not yet published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["powerpoint","m365-copilot","teams","meeting-policy","privacy","group-policy"]
sources:
  - title: "Microsoft 365 Roadmap 557256"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=557256"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Microsoft Copilot"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot"
    kind: "learn"
  - title: "License options for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/copilot-license-options"
    kind: "learn"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Connected experiences in Office"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/connected-experiences"
    kind: "learn"
  - title: "Whether a user can share presentations through PowerPoint Live, where attendees use this feature (Teams admin center)"
    url: "https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing"
    kind: "learn"
  - title: "Whether a user can share presentations through PowerPoint Live, where attendees use this feature (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    kind: "learn"
  - title: "Whether Copilot and other connected experiences that analyse content run in the Office apps (Group Policy Management)"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    kind: "learn"
videos: []
related: ["meeting-policy","microsoft-teams-powerpoint-live-light-theme-support","m365-copilot-copilot-can-edit-your-document-in-powerpoint-499655","licensing"]
controls:
  - governs: "Whether a user can share presentations through PowerPoint Live, where attendees use this feature"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Content sharing > PowerPoint Live"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy> -AllowPowerPointSharing $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy"
    note: "Per-user policy on the presenter; users can still view presentations others share. External participants inherit the organiser's policy. Does not govern Copilot itself."
  - governs: "Whether Copilot and other connected experiences that analyse content run in the Office apps"
    scope: "user"
    ui:
      surface: "Group Policy Management"
      path: "User Configuration > Policies > Administrative Templates > Microsoft Office 2016 > Privacy > Trust Center > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    api:
      kind: "other"
      call: "Registry: HKEY_CURRENT_USER\\Software\\Policies\\Microsoft\\office\\16.0\\common\\privacy usercontentdisabled=2"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls"
    note: "Turned off, Copilot is unavailable in Excel, OneNote, Outlook, PowerPoint and Word (current versions on Windows, Mac, iOS or Android). Not stated whether it reaches the PowerPoint Live attendee view. Also set through Cloud Policy."
  - governs: "Admin switch for Copilot explanations of slide selections in PowerPoint Live"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting specific to this feature at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-03"
updated: "2026-12-05"
roadmapModified: "2026-06-22T23:00:47"
changes:
  - date: "2026-12-03"
    note: "New briefing: launched Copilot explanations of selected slide text for PowerPoint Live attendees, with the PowerPoint Live meeting policy and the Office connected-experiences policy as the available controls."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 42 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-03"
    note: "Corrected the cost rating to medium; replaced unsupported statements on presenter visibility and on Copilot taking no action; added the E7 licensing option and the app-version qualification for the connected-experiences policy."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 43 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-03"
    note: "Removed the unsupported statement that the option appears on Windows but not on other platforms, from the risk assessment and from indirect costs."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 43 statements confirmed"
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 49 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Narrowed the connected-experiences policy note to name PowerPoint Designer and Translator rather than every content-analysing experience; removed the open question on Copilot interaction history, which Microsoft's privacy page answers."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 52 statements confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 48 statements confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 48 statements confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 48 statements confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 48 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 48 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 48 statements not yet confirmed"
version: 4
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 48
  confirmed: 48
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "b643129a0d81e10eaff498538eb772de"
---

## What's changing

Attendees in a PowerPoint Live meeting can select text on a slide and ask Copilot to explain it. Microsoft's release notes for August 25, 2026 describe the steps as joining a PowerPoint Live meeting as an attendee, selecting any text on a slide, and reading Copilot's explanation in the side pane. The same notes say the slide content was previously static and non-interactive for attendees, and that the feature "maintains data security by processing content within the meeting environment".

The release notes list the feature for Windows, and the roadmap record lists the Desktop platform. Microsoft Learn has no page for the feature beyond that release-notes entry, so what follows about its behaviour rests on it and on the roadmap description.

The roadmap item is **Launched**, with a target of June CY2026, in General Availability, for the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

Attendees can ask Copilot to explain selected slide text during a PowerPoint Live meeting. Microsoft does not state whether presenters can see those interactions. For most decks that is helpful, but for board, legal or HR presentations, service owners may want presenters to know before they share.

The release notes give no admin step before attendees can use it, and Microsoft Learn documents no switch specific to it at the time of writing (December 2026). Expect it to be available to licensed attendees on Windows desktop without anyone choosing it for them. The levers that exist are broader: who may present through PowerPoint Live, and whether Copilot features run at all in the Office apps.

## Risk assessment

**Data exposure**
- Copilot is given the slide text an attendee selects. That text is already on the attendee's screen, and Microsoft says the content is processed within the meeting environment. Microsoft does not say whether the explanation also draws on other organisational data the attendee can reach.

**Security & identity**
- No change documented. Microsoft does not describe a new identity, permission or connection for this feature.

**Autonomy & actions**
- Microsoft describes the capability as explaining selected slide text in a side pane.

**Change & support**
- Microsoft does not say whether presenters can see or stop attendees using it. Expect questions from presenters of sensitive decks and from attendees about where the option is available.
- Copilot's explanation may be wrong or out of context. Microsoft's privacy page says generative AI responses "aren't guaranteed to be 100% factual", which matters when attendees act on an explanation of a technical or legal slide.

## Cost and licensing

**Licence.** Microsoft's release notes title the feature "Explain slide selection during PowerPoint Live with Microsoft 365 Copilot". The Microsoft Copilot service description says Microsoft 365 Copilot "is an add-on plan with specific licensing prerequisites". The licensing-options page also says Microsoft Copilot is available with Microsoft 365 E7 or as an add-on. The Microsoft Copilot overview also describes users without the add-on who "can use Copilot in Word, Excel, PowerPoint, and OneNote" (Microsoft 365 Copilot (Basic)); whether those users get this feature is not yet published.

**Meter.** Microsoft publishes no meter or separate price for this feature at the time of writing (December 2026).

**Indirect costs.** Time to brief presenters and answer attendee helpdesk questions.

## Scope

- **Who:** attendees of PowerPoint Live meetings, per the release notes. Licence scope as under Cost and licensing.
- **Platforms:** Windows in the release notes; Desktop in the roadmap record.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists them. No government cloud is listed on the item.
- **Prerequisite:** a PowerPoint Live session, which a presenter can start only where their Teams meeting policy allows PowerPoint Live.
- **Rollout:** Launched, target June CY2026, General Availability.

## Governance guidance

### Before rollout
- Check which Teams meeting policies allow PowerPoint Live (Teams admin center > Meetings > Meeting policies), since attendees can only use this feature in a PowerPoint Live session.
- Decide whether presenters of sensitive decks should share by another method where they do not want attendees to put slide text to Copilot.
- Confirm with Microsoft which licence the feature needs before promising it to users without the Microsoft 365 Copilot add-on.

### At rollout
- Tell presenters that attendees on Windows can select slide text and get a Copilot explanation in a side pane.
- Tell attendees that Copilot's explanation can be wrong and that the presenter remains the source for what a slide means.

### After rollout
- Watch Message center and the Microsoft 365 Copilot release notes for an admin setting or a licence statement specific to this feature.
- Review whether the Allow the use of connected experiences in Office that analyze content policy removes the option from PowerPoint Live attendees before relying on it to do so.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a user can share presentations through PowerPoint Live, where attendees use this feature</strong><br><small>User</small><br><small class="controls__note">Per-user policy on the presenter; users can still view presentations others share. External participants inherit the organiser's policy. Does not govern Copilot itself.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Content sharing › PowerPoint Live <a href="https://learn.microsoft.com/microsoftteams/meeting-policies-content-sharing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy&gt; -AllowPowerPointSharing $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot and other connected experiences that analyse content run in the Office apps</strong><br><small>User</small><br><small class="controls__note">Turned off, Copilot is unavailable in Excel, OneNote, Outlook, PowerPoint and Word (current versions on Windows, Mac, iOS or Android). Not stated whether it reaches the PowerPoint Live attendee view. Also set through Cloud Policy.</small></td><td data-label="Admin UI"><strong>Group Policy Management</strong><br>User Configuration › Policies › Administrative Templates › Microsoft Office 2016 › Privacy › Trust Center › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry: HKEY_CURRENT_USER\Software\Policies\Microsoft\office\16.0\common\privacy usercontentdisabled=2</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/manage-privacy-controls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Admin switch for Copilot explanations of slide selections in PowerPoint Live</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting specific to this feature at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns this feature on or off by itself at the time of writing (December 2026). The two controls in the table are broader:

- The **PowerPoint Live** meeting policy decides who can share a presentation through PowerPoint Live. It is a per-user policy on the presenter; a user whose policy turns it off can still view presentations that others share. External participants, including anonymous, guest and external access users, inherit the meeting organiser's policy.
- The **Allow the use of connected experiences in Office that analyze content** policy makes Microsoft Copilot features unavailable in Excel, OneNote, Outlook, PowerPoint and Word when it is turned off (when running the most current version of these apps on Windows, Mac, iOS or Android devices), and it also switches off connected experiences such as PowerPoint Designer and Translator. Microsoft's list of apps does not name Teams, and Microsoft does not say whether an attendee's PowerPoint Live view counts as PowerPoint for this policy.

The meeting policy is managed in the Teams admin center; the privacy policy through Group Policy, Cloud Policy or the registry.

## Open questions

- Does the feature need the Microsoft 365 Copilot add-on licence, or do users with Microsoft 365 Copilot (Basic) get it too? Watch the Microsoft 365 Copilot release notes and the Microsoft Copilot service description.
- Will Microsoft add an admin or presenter setting to turn off Copilot explanations in a PowerPoint Live session? Watch Message center.
- Does the Allow the use of connected experiences in Office that analyze content policy reach the attendee's PowerPoint Live view, or only the PowerPoint app?
- Does Copilot draw on anything beyond the selected slide text when it explains it?
- Can external and guest attendees use it in your meetings, and under whose licence?

<!-- rationale
risk: Low. Copilot explains slide text the attendee can already see in the meeting, and Microsoft says the content is processed within the meeting environment.
cost: Medium. Budget for Copilot licensing for intended attendees who are not already entitled, plus presenter and attendee communications; entitlement for Microsoft 365 Copilot (Basic) users is not yet published.
impact: Medium. Attendees of PowerPoint Live meetings on Windows desktop see a new option, and presenters may field questions shaped by Copilot's explanations.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model and notes; Cost and licensing: Licence; rationale: cost / licensing: The add-on licensing model rests on the service description's statement that Microsoft 365 Copilot is an add-on plan with licensing prerequisites. | Found: Microsoft 365 Copilot is an add-on plan with specific licensing prerequisites. | Fix: After the E7 sentence in licensing.notes and Cost and licensing: Licence, add: "The licensing-options page also says Microsoft 365 Copilot can be purchased without a qualifying Microsoft 365 subscription; users still need licences for the Microsoft 365 apps and services where they use it." Cite https://learn.microsoft.com/copilot/plan/copilot-license-options. That page and the current overview qualify the service description's add-on wording with a standalone purchase route. | Source: https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot
-->
