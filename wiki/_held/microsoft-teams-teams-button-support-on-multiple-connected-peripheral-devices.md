---
title: "Microsoft Teams: Teams button works on several connected certified USB peripherals at once"
slug: "microsoft-teams-teams-button-support-on-multiple-connected-peripheral-devices"
roadmapId: 485714
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "In the Teams desktop app, the Teams button on any connected certified USB headset or speakerphone now responds, with no device to pick in settings. No admin action or licence is documented; tell support staff."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High"]
platforms: ["Desktop"]
targetDate: "May CY2025"
previewDate: null
risk: "low"
cost: "none"
impact: "low"
defaultState: "on"
action: "none"
licensing:
  model: "included"
  notes: "Comes with Microsoft Teams: the personal peripherals page says no additional licences are required to use certified for Microsoft Teams personal peripherals. Nothing specific to this feature is published."
audiences: ["m365-admin","service-owner","end-user"]
tags: ["teams","teams-certified-peripherals","vdi","user-experience","gcc","gcc-high"]
sources:
  - title: "Personal Peripherals for Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/devices/personal-peripherals"
    kind: "learn"
  - title: "Native Bluetooth personal peripherals for Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/devices/bluetooth-devices"
    kind: "learn"
  - title: "New VDI solution for Teams"
    url: "https://learn.microsoft.com/microsoftteams/vdi-2"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 485714"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=485714"
    kind: "roadmap"
videos: []
related: ["vdi"]
controls:
  - governs: "Whether Teams responds to the Teams button on every connected certified peripheral"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin switch for this behaviour at the time of writing (December 2026)."
confidence: "high"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2025-05-02T22:00:26"
changes:
  - date: "2026-12-12"
    note: "New briefing: Teams button support across several connected certified USB peripherals, with Bluetooth and VDI limits."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 32 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-12"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 32
  confirmed: 30
  unconfirmed: 0
  contradicted: 2
  attempts: 1
  hash: "9e263df5e0b04821362a61ba36f2b7cc"
---

## What's changing

Users can press the Teams button on any of several certified USB peripherals connected to the same computer, and Teams responds, without first choosing one device in the Teams devices settings. Microsoft's [Personal Peripherals for Microsoft Teams](https://learn.microsoft.com/microsoftteams/devices/personal-peripherals) page describes the feature for certified for Microsoft Teams personal peripheral USB devices, wired or with a dongle, connected to the same host device such as a laptop.

The roadmap item gives an example: the Teams button on headset A brings up the meeting pre-join screen, the button on headset B joins the meeting, and the button on a connected speakerphone raises a hand. The Learn page lists what the Teams button does: bring Teams to the foreground, open the pre-join screen from a meeting notification, join from the pre-join screen, and raise or lower a hand when pressed and held. With this feature, those actions work from the button on each connected certified USB device.

The Learn page states the capability in the present tense ("You can now use") and names no admin step, so it reaches users with certified peripherals without an administrator doing anything. The roadmap record lists the item as Rolling out, with a target of May CY2025, for the Teams desktop platform, in General Availability and Targeted Release.

## Why it matters

This is a convenience change for people who keep a headset and a speakerphone, or two headsets, plugged in at once. Without any admin action, a button press on a device that is not the one selected in Teams may now act on a meeting, for example joining it or raising a hand. Expect occasional questions to the service desk from users who are surprised that the "other" device responded.

There is no data, identity or spend angle. The main thing for a service owner is to know the behaviour exists, and where Microsoft draws its limits: the feature is described for USB devices with a wire or a dongle, Bluetooth peripherals paired directly to the computer have a known issue with more than one connected, and the Teams button is not currently supported in virtual desktops with SlimCore-based optimisation.

## Risk assessment

**Data exposure**
- No change described: Microsoft describes the button acting on the user's own Teams notifications and meetings, and no new data access.

**Security & identity**
- No change described: Microsoft's page describes no new sign-in, account or permission for the feature.

**Autonomy & actions**
- A press on any connected certified USB device can join a meeting from the pre-join screen or raise a hand. A user who leaves a second headset or speakerphone plugged in, within reach of someone else, could trigger these actions unintentionally. Microsoft Learn documents no admin setting that limits this at the time of writing (December 2026).

**Change & support**
- Native Bluetooth peripherals are a different case: Microsoft's Bluetooth peripherals page lists, as a known issue, that the Teams button won't work consistently when more than one Bluetooth peripheral is connected directly to the laptop at the same time. Brief the service desk that this feature covers USB devices with a wire or a dongle.
- In virtual desktops using SlimCore-based optimisation, Microsoft's VDI page says a Microsoft Teams button on a certified Teams device isn't currently supported, so virtual desktop users do not get this behaviour.

## Cost and licensing

Microsoft's [Personal Peripherals for Microsoft Teams](https://learn.microsoft.com/microsoftteams/devices/personal-peripherals) page says no additional licences are required to use certified for Microsoft Teams personal peripherals, and that they are designed to work out-of-the-box with Microsoft Teams. The page names no meter or charge for the feature. The indirect cost is a short note to the service desk. Nothing specific to this feature's licensing is published beyond that statement.

## Scope

- **Users:** Teams desktop app users with more than one certified for Microsoft Teams personal peripheral connected over USB (with a wire or a dongle) to the same computer.
- **Devices:** certified USB peripherals. Native Bluetooth peripherals paired directly to the computer are not named for this feature, and Microsoft lists inconsistent Teams button behaviour with more than one of them connected as a known issue.
- **Virtual desktops:** the Teams button is not currently supported under SlimCore-based VDI optimisation.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC and GCC High, as the roadmap record lists them.
- **Platform and rollout:** Desktop; General Availability and Targeted Release; status Rolling out, target May CY2025.
- **Roles:** Microsoft Learn documents no admin role or setting for this feature at the time of writing (December 2026).

## Governance guidance

### Before rollout
- Tell the service desk that the Teams button on any connected certified USB headset or speakerphone now acts in Teams, not only the device selected in Teams settings.
- Note which teams use virtual desktops with SlimCore-based optimisation, where the Teams button is not currently supported, so their questions are routed correctly.

### At rollout
- Add a line to user guidance that pressing and holding the Teams button on any connected certified device raises or lowers a hand in a meeting.
- Advise users who pair Bluetooth headsets directly to their laptop that the feature is described for USB devices with a wire or a dongle.

### After rollout
- Watch service desk tickets for unexpected meeting joins or raised hands from a second device, and point users to unplugging unused peripherals.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Teams responds to the Teams button on every connected certified peripheral</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin switch for this behaviour at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin centre setting and no Teams PowerShell parameter that turns this behaviour on or off at the time of writing (December 2026). The personal peripherals page presents it as part of how certified peripherals work with the Teams desktop app. The practical lever is on the user's desk: which certified devices stay connected to the computer.

## Open questions

- Does the behaviour apply to the Teams desktop app on Mac as well as Windows? The roadmap lists only "Desktop". Watch the Personal Peripherals for Microsoft Teams page.
- Will Microsoft add an admin or user setting to limit the Teams button to one selected device? Watch Message center and the Teams PowerShell reference.
- Which Teams desktop app version first carries the behaviour, given the roadmap still shows Rolling out after a May CY2025 target?
- Will native Bluetooth peripherals get the same multi-device support? Watch the Native Bluetooth personal peripherals page.

<!-- rationale
risk: Low. The change only lets a button on hardware users already have act on their own Teams notifications and meetings; Microsoft describes no new data access.
cost: None. Microsoft's personal peripherals page says no additional licences are required to use certified for Microsoft Teams personal peripherals.
impact: Low. Only desktop users with more than one certified USB peripheral plugged in at the same time notice a difference.
-->

<!-- verifier-findings (2026-12-12, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] summary / licensing: No licence is documented for this feature. | Found: No additional licenses are required to use certified for Microsoft Teams personal peripherals. | Fix: Replace 'No admin action or licence is documented; tell support staff.' with 'No admin action is documented, and no additional licences are required for certified peripherals; tell support staff.' The cited Personal Peripherals page publishes this licensing statement. | Source: https://learn.microsoft.com/microsoftteams/devices/personal-peripherals
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] front matter: action; summary; Governance guidance / consistency: The none action rating fits an arriving change for which the briefing recommends service-desk and user communication. | Found: action: "none"; defaultState: "on"; summary: "tell support staff"; Before rollout: "Tell the service desk"; At rollout: "Add a line to user guidance". | Fix: Set action to 'prepare': the Assessment scales definition uses prepare for an arriving, low-risk and low-cost change needing communication, whereas none means awareness only with nothing to configure or decide.
-->
