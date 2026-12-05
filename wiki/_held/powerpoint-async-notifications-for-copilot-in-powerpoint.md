---
title: "PowerPoint for Mac: Copilot notifies you when work is complete or needs attention"
slug: "powerpoint-async-notifications-for-copilot-in-powerpoint"
roadmapId: 570436
topic: "modern-work"
products: ["PowerPoint"]
summary: "Microsoft plans notifications from Copilot in PowerPoint on Mac so users can leave the app and be told when work finishes or needs attention. No admin setting, default or price is published yet, so the action is to review."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Mac"]
targetDate: "October CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "mixed"
  notes: "The Microsoft Copilot overview says users without the Microsoft 365 Copilot add-on can use Copilot in PowerPoint (Basic), and add-on holders get the full experience (Premium). Which tier gets notifications is not yet published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["powerpoint","m365-copilot","macos","notifications","cloud-policy","microsoft-365-apps"]
sources:
  - title: "Microsoft 365 Roadmap 570436"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=570436"
    kind: "roadmap"
  - title: "Microsoft Copilot overview"
    url: "https://learn.microsoft.com/copilot/plan/copilot-overview"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Use preferences to manage privacy controls for Office for Mac"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
  - title: "copilotPolicySetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotpolicysetting"
    kind: "learn"
videos: []
related: ["powerpoint-async-notifications-for-powerpoint-agent-windows-desktop","powerpoint-async-notifications-for-powerpoint-agent-web","m365-copilot-copilot-can-edit-your-document-in-powerpoint-557177","cloud-policy"]
controls:
  - governs: "Whether Copilot features, Copilot in PowerPoint included, are available in Office apps on Mac"
    scope: "group"
    ui:
      surface: "Microsoft 365 Apps admin center"
      path: "Customization > Policy Management > Policy configurations > Create > Start with the basics > Choose the scope > Configure Settings > Allow the use of connected experiences in Office that analyze content"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences"
    api:
      kind: "other"
      call: "Preference domain com.microsoft.office, key OfficeExperiencesAnalyzingContentPreference, value FALSE"
      docs: "https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences"
    note: "Turns off Copilot in Excel, OneNote, Outlook, PowerPoint and Word together, not notifications alone. Cloud Policy role: Office Apps Administrator (recommended)."
  - governs: "Whether Copilot notifications in PowerPoint can be turned on or off, or limited to users"
    scope: "tenant"
    ui: null
    api: null
    note: "No admin centre, policy or API setting for this feature is documented at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-09-25T22:37:50"
changes:
  - date: "2026-12-05"
    note: "New briefing: roadmap-only description of Copilot notifications in PowerPoint for Mac; no Learn page, admin setting or price for it yet."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 54 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-05"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 54
  confirmed: 51
  unconfirmed: 2
  contradicted: 1
  attempts: 1
  hash: "6de696bf86107ed66ae1edb3158fe56a"
---

## What's changing

Microsoft plans to let people start work with Copilot in PowerPoint on Mac, then leave PowerPoint, switch devices, go offline or end their workday, and still be told when Copilot has finished or needs their attention. That is the whole of the roadmap item's description.

Microsoft Learn does not describe this capability yet, so what follows about its behaviour is the roadmap's description. The roadmap does not say how the notification is delivered, which devices receive it, what it shows, or what "requires attention" means in practice.

The roadmap record lists the status as In development, a target of October CY2026, the General Availability phase, the Worldwide (Standard Multi-Tenant) cloud and the Mac platform. The target month has passed with the record still at In development at the time of writing (December 2026). It gives no preview date and no more-information link. Separate roadmap items describe similar notifications for the PowerPoint agent on the web and on Windows: see [/features/powerpoint-async-notifications-for-powerpoint-agent-web/](/features/powerpoint-async-notifications-for-powerpoint-agent-web/) and [/features/powerpoint-async-notifications-for-powerpoint-agent-windows-desktop/](/features/powerpoint-async-notifications-for-powerpoint-agent-windows-desktop/).

## Why it matters

For a service owner this changes how people work with Copilot in PowerPoint rather than what it can reach: the roadmap implies that Copilot work carries on after the user leaves the app, and users will rely on a notification to come back. Once users expect to be told, a missed or delayed notification becomes a service desk question, so the support team needs to know where notifications appear before users ask.

Microsoft has not stated what happens on arrival or whether an admin switch for notifications exists. No source says existing behaviour changes, so treat this as a change to communicate and test rather than one to configure. The control that exists today governs Copilot in PowerPoint on Mac as a whole, not notifications.

## Risk assessment

**Data exposure**
- The roadmap does not say whether a notification shows presentation content or only a status. If it appears on another device or on a locked screen, that matters; confirm what it displays before rollout.

**Security & identity**
- Microsoft has not described which account or devices receive the notification. Confirm this before telling users they can switch devices and still be notified.

**Autonomy & actions**
- The roadmap implies Copilot keeps working while the user is away, and that it may stop and wait when work "requires attention". It does not say what Copilot may do unattended; confirm this before relying on it for shared or sensitive decks.

**Change & support**
- Expect "I never got the notification" calls. No admin or user setting for notifications is documented at the time of writing (December 2026), so the service desk has nothing to check yet beyond whether Copilot itself is available.

## Cost and licensing

The Microsoft Copilot overview says users who don't have the Microsoft 365 Copilot add-on licence can still use Copilot in Word, Excel, PowerPoint and OneNote (the Microsoft 365 Copilot (Basic) experience), and that add-on holders get the full experience of Copilot in those apps (Premium). Some features in both are subject to fair use limits. Notifications belong to Copilot in PowerPoint, but Microsoft has not published which of these tiers includes them.

A licence, charge or meter specific to notifications is not yet published, and the roadmap item names none. The cost the sources show is admin time: piloting the feature and telling Mac users what to expect.

## Scope

- **Platforms and clouds:** the roadmap lists Mac only, the Worldwide (Standard Multi-Tenant) cloud and the General Availability phase.
- **Users:** people who use Copilot in PowerPoint on Mac. Which licence tier receives notifications is not yet published.
- **Versions and rollout:** Microsoft has not said which PowerPoint for Mac version or update channel will carry it.
- **Prerequisite in practice:** Copilot features must be available in PowerPoint on the Mac. The Copilot privacy page says that turning off connected experiences that analyze content removes Copilot features from PowerPoint, including on Mac.

## Governance guidance

### Before rollout
- Check whether a Cloud Policy configuration or Mac preference already turns off connected experiences that analyze content for any users; those users will not see Copilot in PowerPoint, and so not this feature either.
- Confirm with your Microsoft account team or in Message center whether notifications need the Microsoft 365 Copilot add-on or also reach users with the Basic experience.
- Brief the service desk that notifications are planned for PowerPoint on Mac and that Microsoft has not yet said where they appear.

### At rollout
- Watch Message center and the roadmap item for a status change from In development and for any notice that gives a rollout window or an admin setting.
- Test with a pilot Mac user: start a Copilot task in PowerPoint, close the app, and note where the notification arrives, how long it takes and what it shows.

### After rollout
- Record whether a notification setting appears in the Microsoft 365 admin center or the Microsoft 365 Apps admin center, and add it to your runbook when Microsoft documents it.
- Review service desk tickets about missed notifications and feed them back through Microsoft support.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot features, Copilot in PowerPoint included, are available in Office apps on Mac</strong><br><small>Group</small><br><small class="controls__note">Turns off Copilot in Excel, OneNote, Outlook, PowerPoint and Word together, not notifications alone. Cloud Policy role: Office Apps Administrator (recommended).</small></td><td data-label="Admin UI"><strong>Microsoft 365 Apps admin center</strong><br>Customization › Policy Management › Policy configurations › Create › Start with the basics › Choose the scope › Configure Settings › Allow the use of connected experiences in Office that analyze content <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Preference domain com.microsoft.office, key OfficeExperiencesAnalyzingContentPreference, value FALSE</code> <a href="https://learn.microsoft.com/microsoft-365-apps/privacy/mac-privacy-preferences" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Copilot notifications in PowerPoint can be turned on or off, or limited to users</strong><br><small>Tenant</small><br><small class="controls__note">No admin centre, policy or API setting for this feature is documented at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

No admin or API control specific to Copilot notifications in PowerPoint is documented at the time of writing (December 2026); the last row records that gap. The other row is the existing control over Copilot features on Mac. It switches off Copilot in PowerPoint, Word, Excel, OneNote and Outlook together, not notifications alone, and should not be mistaken for a notification setting.

Cloud Policy configurations are managed in the Microsoft 365 Apps admin center; the Office Apps Administrator role is the recommended role. The preference can instead be enforced through a configuration profile or a mobile device management (MDM) server; when it is enforced, users can't change it. If the preference is not set, connected experiences that analyze content are available to users. See [/concepts/cloud-policy/](/concepts/cloud-policy/).

## Open questions

- Are notifications on by default for Copilot in PowerPoint on Mac, and can an admin or user turn them off? Watch Message center.
- Where are notifications delivered (macOS notification centre, mobile, Teams, email), and do they include presentation content?
- Do notifications need the Microsoft 365 Copilot add-on, or do they also reach users with the Basic experience?
- What does Copilot do while the user is away, and what kinds of event count as "requires attention"?
- When will it ship, given the October CY2026 target has passed with the item still In development?

<!-- rationale
risk: Low. The roadmap describes notifications only, with no new data access or action; the default state and what a notification contains are not stated, so the rating rests on today's Copilot in PowerPoint behaviour continuing.
cost: Low. Copilot in PowerPoint comes with the Microsoft 365 Copilot (Basic) and (Premium) experiences; a licence tier, charge or meter specific to notifications is not yet published, so the known cost is pilot checks and user communication.
impact: Low. Only people who use Copilot in PowerPoint on Mac are in scope, and the roadmap lists Mac as the only platform for this item.
-->

<!-- verifier-findings (2026-12-05, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] front matter: licensing.notes; Cost and licensing / licensing: Users without the Microsoft 365 Copilot add-on licence can still use Copilot in Word, Excel, PowerPoint and OneNote. | Found: Copilot Chat (Basic) license: You don't have the Microsoft 365 Copilot add-on license and don't have access to Copilot in Word, Excel, PowerPoint, and OneNote. | Fix: Replace the opening clause in Cost and licensing with 'Microsoft 365 Copilot (Basic) users can use Copilot in Word, Excel, PowerPoint and OneNote without the Microsoft 365 Copilot add-on licence'. In licensing.notes, replace 'users without the Microsoft 365 Copilot add-on can use Copilot in PowerPoint (Basic)' with 'Microsoft 365 Copilot (Basic) users can use Copilot in PowerPoint without the Microsoft 365 Copilot add-on'. The overview distinguishes these users from Copilot Chat (Basic) users, who lack in-app access: https://learn.microsoft.com/copilot/plan/copilot-overview. | Source: https://learn.microsoft.com/copilot/plan/copilot-overview
- [unsupported, major] Why it matters; rationale: risk / behaviour: The change does not change what Copilot can reach or introduce new data access or actions. | Found: Searched: 'PowerPoint Copilot asynchronous notifications unattended tasks pause requires attention data access'; read the roadmap, Copilot release notes and Copilot privacy page. None states unchanged data access or action boundaries for this notification capability. | Fix: Replace 'this changes how people work with Copilot in PowerPoint rather than what it can reach' with 'this is a planned change to how people work with Copilot in PowerPoint'. In rationale: risk, replace 'with no new data access or action' with 'without describing its data access or unattended actions'.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Copilot may stop and wait when work requires attention. | Found: Searched: 'PowerPoint Copilot asynchronous notifications unattended tasks pause requires attention data access'; read the roadmap and Copilot release notes. The record promises an attention notification, not that execution stops or waits. | Fix: Replace 'and that it may stop and wait when work "requires attention"' with 'and says users will be notified when work "requires attention"'.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].note; Scope: Prerequisite in practice; Governance guidance; Governance controls / applicability: The connected-experiences control affects Copilot in PowerPoint on Mac. | Found: This applies to when you're running the most current version of these apps on Windows, Mac, iOS, or Android devices. | Fix: Add 'Microsoft documents this effect for the most current version of these apps' to controls[0].note and qualify the Scope sentence as 'including on Mac when running the most current version of the app'. Source: https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy. | Source: https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy
-->
