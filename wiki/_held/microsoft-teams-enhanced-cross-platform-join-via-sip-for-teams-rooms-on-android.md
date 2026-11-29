---
title: "Microsoft Teams Rooms on Android: join third-party meetings over SIP instead of Direct Guest Join"
slug: "microsoft-teams-enhanced-cross-platform-join-via-sip-for-teams-rooms-on-android"
roadmapId: 558539
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams Rooms on Android can join Zoom, Webex, Google Meet and other third-party meetings over SIP. It needs a Teams Rooms Pro licence, a Cloud Video Interop provider plan and an admin-assigned PowerShell policy; nothing changes until then."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Android"]
targetDate: "June CY2026"
previewDate: null
risk: "low"
cost: "medium"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "mixed"
  notes: "A Teams Rooms Pro licence on the room's resource account (Microsoft Learn, SIP and H.323 Dialing with Teams Rooms) plus a SIP-supporting plan from a certified Cloud Video Interop (CVI) provider, bought under a separate agreement."
audiences: ["m365-admin","service-owner","finops"]
tags: ["teams-rooms","teams","pro-management-portal","direct-guest-join","exchange","cloud-video-interop","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 558539"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=558539"
    kind: "roadmap"
  - title: "Third-party meetings on Teams Rooms"
    url: "https://learn.microsoft.com/microsoftteams/rooms/third-party-join"
    kind: "learn"
  - title: "SIP and H.323 Dialing with Teams Rooms"
    url: "https://learn.microsoft.com/microsoftteams/rooms/meetings-with-sip-h323-devices"
    kind: "learn"
  - title: "Release notes for Microsoft Teams Rooms"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-release-note"
    kind: "learn"
  - title: "Managing settings for Teams devices"
    url: "https://learn.microsoft.com/microsoftteams/rooms/pro-portal-settings"
    kind: "learn"
  - title: "Microsoft Teams Rooms licenses"
    url: "https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing"
    kind: "learn"
  - title: "Whether SIP and H.323 dialing, and so SIP join, is enabled in a video teleconferencing policy (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/teams/set-csteamsroomvideoteleconferencingpolicy"
    kind: "learn"
  - title: "Which Teams Rooms resource accounts receive the SIP policy (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/teams/grant-csteamsroomvideoteleconferencingpolicy"
    kind: "learn"
videos: []
related: ["microsoft-teams-enhanced-media-quality-for-direct-guest-join","microsoft-teams-one-stop-admin-portal-for-teams-devices-with-teams-rooms-pro-management","microsoft-teams-improved-device-settings-experience-on-teams-rooms-on-android"]
controls:
  - governs: "Whether SIP and H.323 dialing, and so SIP join, is enabled in a video teleconferencing policy"
    scope: "other"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsRoomVideoTeleConferencingPolicy -Identity <policy name> -Enabled $true"
      docs: "https://learn.microsoft.com/powershell/module/teams/set-csteamsroomvideoteleconferencingpolicy"
    note: "Create the policy first with New-CsTeamsRoomVideoTeleConferencingPolicy. When Enabled is set, -AreaCode (GUID from the CVI provider) is required."
  - governs: "Which Teams Rooms resource accounts receive the SIP policy"
    scope: "other"
    ui: null
    api:
      kind: "powershell"
      call: "Grant-CsTeamsRoomVideoTeleConferencingPolicy -Identity <room alias> -PolicyName <policy name>"
      docs: "https://learn.microsoft.com/powershell/module/teams/grant-csteamsroomvideoteleconferencingpolicy"
    note: "-Global applies to all rooms without an explicit assignment; -Group assigns to a group."
  - governs: "Whether rooms accept SIP and H.323 calls from devices outside the tenant"
    scope: "other"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsRoomVideoTeleConferencingPolicy -Identity <policy name> -ReceiveExternalCalls Disabled"
      docs: "https://learn.microsoft.com/powershell/module/teams/set-csteamsroomvideoteleconferencingpolicy"
    note: "Values: Enabled, Disabled. PlaceExternalCalls governs outbound calls to devices outside the tenant."
  - governs: "Which third-party meeting platforms a room can join"
    scope: "other"
    ui:
      surface: "Teams Rooms Pro Management portal"
      path: "Rooms > room > Settings > Meetings > meeting platforms"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/third-party-join"
    api: null
    note: "Needs Rooms Management permissions in the portal. Bulk changes through Device settings jobs or templates. Also settable on the device."
  - governs: "Whether the room mailbox keeps invite bodies and accepts externally created meeting invites"
    scope: "other"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CalendarProcessing <UserPrincipalName> -ProcessExternalMeetingMessages $True -DeleteComments $False"
      docs: "https://learn.microsoft.com/microsoftteams/rooms/third-party-join"
    note: "Exchange Online PowerShell. Needed for third-party join buttons by SIP or Direct Guest Join."
confidence: "high"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-09-01T23:00:02"
changes:
  - date: "2026-11-29"
    note: "New briefing: SIP join for third-party meetings on Teams Rooms on Android, with the Teams PowerShell policy, provider and licence requirements."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 73 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 73
  confirmed: 69
  unconfirmed: 1
  contradicted: 3
  attempts: 1
  hash: "13c1079398e1de732be107af8ba5341e"
---

## What's changing

Teams Rooms on Android devices can now join meetings hosted on other platforms (Zoom, Cisco Webex, Google Meet and others) over SIP (Session Initiation Protocol, the standard video-conferencing signalling protocol) rather than only through Direct Guest Join, the web-based (WebRTC) join that Android rooms otherwise use. Microsoft Learn calls this "Cross-Platform meetings via SIP join".

Microsoft's [third-party meetings page](https://learn.microsoft.com/microsoftteams/rooms/third-party-join) says that once SIP calling is enabled on an Android room, it "automatically uses SIP instead of WebRTC to join the enabled third-party meetings", and falls back to Direct Guest Join when the invite has no SIP dial string. That fallback works from the calendar join button: if users join by ID and the meeting has no SIP capability, the call fails. If SIP calling is not enabled, Android rooms use only Direct Guest Join. The page's comparison table lists, for SIP join, video up to 1080p / 30 fps (720p for Direct Guest Join), HDMI content sharing, two front-of-room displays, no need for direct internet access, a paid SIP dialing plan and the Teams Rooms Pro licence.

SIP calling itself is off by default. [SIP and H.323 Dialing with Teams Rooms](https://learn.microsoft.com/microsoftteams/rooms/meetings-with-sip-h323-devices) states "By default, SIP and H.323 dialing is disabled"; it is enabled with a Teams Room video teleconferencing policy in Teams PowerShell.

The roadmap item is Launched, General Availability, targeted June CY2026, for Worldwide, GCC, GCC High and DoD. The [Teams Rooms release notes](https://learn.microsoft.com/microsoftteams/rooms/rooms-release-note) list "Enhanced cross-platform join via SIP" in Android build 1449/1.0.96.2026129709 (June 2026), and list SIP/H.323 dialing for Android, which the Learn page says SIP join needs enabled, in build 1449/1.0.96.2026249711 (September 2026).

## Why it matters

For rooms that already use Direct Guest Join, this moves third-party meetings onto a route with higher published video quality and HDMI sharing, and away from rooms needing direct internet access to the provider. The price is a second contract: a SIP plan from a CVI provider, on top of Teams Rooms Pro for every room that uses it. Expect the decision to sit with whoever owns room budgets as much as with the Teams admin.

If nobody acts, SIP dialing stays disabled, as the SIP page states, and Android rooms keep using Direct Guest Join for the platforms already switched on. Once SIP is enabled, the main support risk is the join-by-ID failure for meetings without SIP, which Microsoft tells admins to plan for.

## Risk assessment

**Data exposure**
- SIP and H.323 calls are "routed through the Microsoft 365 cloud to your plan provider", so room audio, video and shared content in a SIP-joined meeting pass to the CVI provider under your agreement with it. Assign the policy only to rooms where that is acceptable (Grant-CsTeamsRoomVideoTeleConferencingPolicy row).
- Third-party join relies on the room mailbox keeping invite bodies and accepting externally created invites (Set-CalendarProcessing row). That applies to Direct Guest Join too, not only to SIP.

**Security & identity**
- With ReceiveExternalCalls enabled, rooms accept calls from video teleconferencing devices outside the tenant. Microsoft's example policy enables it; set it to Disabled where rooms should only dial out.
- Rooms join with the room's own details, or with a custom name and email set in device settings.

**Autonomy & actions**
- No change: the room joins meetings that users start from the calendar button or by ID.

**Change & support**
- Join by ID fails for third-party meetings without SIP; the calendar button falls back to Direct Guest Join.
- A URL-scanning product other than Defender for Office 365 Safe Links can rewrite join links so the room cannot recognise the meeting.
- Device makers may ship builds later than Microsoft; the release notes say to check with the manufacturer.

## Cost and licensing

**Licence.** The SIP page states that SIP and H.323 dialing is available on Teams Rooms on Windows and Android "licensed with a Microsoft Teams Rooms Pro license", and that the resource account must have that licence assigned. The roadmap item says the feature is available on the Teams Rooms Pro licence. The third-party meetings page lists Teams Rooms Pro for SIP join, against Basic or Pro for Direct Guest Join.

**Provider plan.** You need "an agreement with one of the certified Cloud Video Interop providers" that offer SIP and H.323 dialing, and the comparison table marks a SIP paid dialing plan as required. The provider supplies the AreaCode the policy needs.

**Not yet published.** The [Teams Rooms licenses](https://learn.microsoft.com/microsoftteams/rooms/rooms-licensing) page gives no price for Teams Rooms Pro; provider plan prices are set in your agreement with the provider.

**Indirect costs.** Admin time for Teams PowerShell policy work and mailbox changes, and user communication about join by ID.

## Scope

- **Devices:** Teams Rooms on Android (this item); the same capability is documented for Teams Rooms on Windows.
- **Licence:** Teams Rooms Pro on the room's resource account.
- **Clouds (roadmap record):** Worldwide, GCC, GCC High, DoD.
- **Builds:** the June 2026 Android build 1449/1.0.96.2026129709 introduces SIP join; the release notes add that settings for features from that release onward are managed only in the Teams Rooms Pro Management portal, with Teams Admin Agent 1.0.0.202606082157 or greater. SIP/H.323 dialing for Android appears in build 1449/1.0.96.2026249711.
- **Configuration:** Teams PowerShell for the SIP policy; Exchange Online PowerShell for the room mailbox; the Pro Management portal or local device settings for which platforms a room joins. Pro Management portal settings need Rooms Management permissions in its role-based access control.

## Governance guidance

### Before rollout
- Decide which Android rooms justify a Teams Rooms Pro licence and a CVI provider plan, and sign the provider agreement to obtain the AreaCode GUID.
- Check that each room mailbox keeps invite bodies and accepts external invites with Set-CalendarProcessing in Exchange Online PowerShell.
- Add third-party meeting domains to the URL rewrite exception list if you scan links with a product other than Defender for Office 365 Safe Links.
- Confirm with your device maker when target devices receive the Android builds that carry SIP join and SIP/H.323 dialing.

### At rollout
- Create a named video teleconferencing policy with Enabled $true and the provider's AreaCode, rather than enabling the Global policy for every room.
- Set ReceiveExternalCalls to Disabled in that policy unless rooms must take inbound calls from outside the tenant.
- Assign the policy to pilot rooms with Grant-CsTeamsRoomVideoTeleConferencingPolicy.
- Turn on the meeting platforms each room joins in the Pro Management portal under Settings > Meetings.

### After rollout
- Tell room users to join third-party meetings from the calendar button, since join by ID fails for meetings without SIP.
- Check Settings Job History in the Pro Management portal to confirm platform changes reached each device.
- Review policies with Get-CsTeamsRoomVideoTeleConferencingPolicy when rooms or providers change.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether SIP and H.323 dialing, and so SIP join, is enabled in a video teleconferencing policy</strong><br><small class="controls__note">Create the policy first with New-CsTeamsRoomVideoTeleConferencingPolicy. When Enabled is set, -AreaCode (GUID from the CVI provider) is required.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsRoomVideoTeleConferencingPolicy -Identity &lt;policy name&gt; -Enabled $true</code> <a href="https://learn.microsoft.com/powershell/module/teams/set-csteamsroomvideoteleconferencingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which Teams Rooms resource accounts receive the SIP policy</strong><br><small class="controls__note">-Global applies to all rooms without an explicit assignment; -Group assigns to a group.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Grant-CsTeamsRoomVideoTeleConferencingPolicy -Identity &lt;room alias&gt; -PolicyName &lt;policy name&gt;</code> <a href="https://learn.microsoft.com/powershell/module/teams/grant-csteamsroomvideoteleconferencingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether rooms accept SIP and H.323 calls from devices outside the tenant</strong><br><small class="controls__note">Values: Enabled, Disabled. PlaceExternalCalls governs outbound calls to devices outside the tenant.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsRoomVideoTeleConferencingPolicy -Identity &lt;policy name&gt; -ReceiveExternalCalls Disabled</code> <a href="https://learn.microsoft.com/powershell/module/teams/set-csteamsroomvideoteleconferencingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which third-party meeting platforms a room can join</strong><br><small class="controls__note">Needs Rooms Management permissions in the portal. Bulk changes through Device settings jobs or templates. Also settable on the device.</small></td><td data-label="Admin UI"><strong>Teams Rooms Pro Management portal</strong><br>Rooms › room › Settings › Meetings › meeting platforms <a href="https://learn.microsoft.com/microsoftteams/rooms/third-party-join" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether the room mailbox keeps invite bodies and accepts externally created meeting invites</strong><br><small class="controls__note">Exchange Online PowerShell. Needed for third-party join buttons by SIP or Direct Guest Join.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CalendarProcessing &lt;UserPrincipalName&gt; -ProcessExternalMeetingMessages $True -DeleteComments $False</code> <a href="https://learn.microsoft.com/microsoftteams/rooms/third-party-join" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The SIP policy has no admin centre page: the SIP page states "These features can only be configured using Microsoft Teams PowerShell module." A directly assigned policy takes precedence over Global, and Grant-CsTeamsRoomVideoTeleConferencingPolicy also accepts -Global (all rooms without an explicit assignment) and -Group.

The platform toggles and the SIP policy work together: the toggles decide which providers a room joins, and the policy decides whether it joins them over SIP or Direct Guest Join. Pro Management portal changes apply only to signed-in devices and can be scheduled for the nightly maintenance window. Android rooms can also be set locally under More > Settings > Teams admin settings > Meetings, with the device administrative credentials.

## Open questions

- Does SIP join on Android need the September 2026 build that adds SIP/H.323 dialing, or does the June 2026 build suffice? Watch the Teams Rooms release notes.
- Which certified CVI providers support SIP join from Android rooms in GCC, GCC High and DoD tenants? Check the Cloud Video Interop page and your provider.
- Does the Pro Management portal or the provider show which rooms joined which third-party meetings over SIP, for audit? Watch the Pro Management portal documentation.
- Will join by ID for meetings without SIP gain a fallback to Direct Guest Join? Watch the third-party meetings page.

<!-- rationale
risk: Low. SIP and H.323 dialing is disabled by default and only starts once an admin assigns a Teams PowerShell policy; after that, room audio, video and shared content travel through the Microsoft 365 cloud to the chosen provider.
cost: Medium. Each room's resource account needs a Teams Rooms Pro licence, and the organisation needs a paid SIP plan under an agreement with a certified Cloud Video Interop provider. Prices for either are not on the Learn pages.
impact: Low. Only people using Android rooms where an admin has enabled SIP notice it: third-party meetings join over SIP, and join by ID fails for meetings without SIP.
-->

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[4].governs, note; Risk assessment: Data exposure; Governance guidance: Before rollout / applicability: The printed mailbox command preserves invite bodies without any qualification about the mailbox's calendar-processing mode. | Found: The DeleteComments parameter specifies whether to remove or keep any text in the message body of incoming meeting requests. ... This parameter is used only on resource mailboxes where the AutomateProcessing parameter is set to AutoAccept. | Fix: Add to controls[4].note and the mailbox checklist item: 'DeleteComments applies only when the room mailbox has AutomateProcessing set to AutoAccept.' Cite https://learn.microsoft.com/powershell/module/exchange/set-calendarprocessing. Keep the existing command. | Source: https://learn.microsoft.com/powershell/module/exchange/set-calendarprocessing
- [unsupported, blocker] Cost and licensing: Not yet published / cost: Provider-plan prices are set in the customer's agreement with the provider. | Found: Searched: Teams Rooms Pro price SIP H323 provider plan agreement pricing; "SIP" "Teams Rooms" "pricing" "provider". Read SIP dialing, third-party-join, licensing and cloud-video-interop; they require a plan/agreement but do not state how its price is set. | Fix: Remove 'provider plan prices are set in your agreement with the provider'. If advice is needed, replace it with 'Confirm provider-plan pricing with your provider before budgeting.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing / behaviour: SIP is a standard signalling protocol used for conferencing. | Found: standard protocols defined by the Internet Engineering Task Force's Requests for Comments (RFC). ... The SIP proxy for signaling. This component is the Internet-facing component of Direct Routing that handles SIP (TLS) connections between the SBCs and Direct Routing. | Fix: Narrow the parenthetical to 'Session Initiation Protocol', which the cited third-party meetings page explicitly defines; remove 'the standard video-conferencing signalling protocol' to avoid needing another reference. | Source: https://learn.microsoft.com/microsoftteams/direct-routing-protocols
- [supported, minor] Scope: Builds / behaviour: The June release notes say settings for that release and later releases are managed only in the Pro Management portal. | Found: Management of settings related to features in this release and future releases is only available within the Teams Rooms Pro management portal | Fix: Add: 'The third-party meetings page also documents local Android meeting-platform toggles, while the SIP dialing page says its policy is configured only through Teams PowerShell; the release-note statement should not be read as excluding those routes.' Cite https://learn.microsoft.com/microsoftteams/rooms/third-party-join and https://learn.microsoft.com/microsoftteams/rooms/meetings-with-sip-h323-devices. | Source: https://learn.microsoft.com/microsoftteams/rooms/rooms-release-note
- [contradicted, minor] Governance guidance: Before rollout; Governance controls table / consistency: The checklist instructs administrators to change URL rewrite exceptions, but the table has no corresponding control row. | Found: Add third-party meeting domains to the URL rewrite exception list if you scan links with a product other than Defender for Office 365 Safe Links. ... The controls table covers SIP policies, platform toggles and mailbox processing, not URL rewrite exceptions. | Fix: Remove the URL-rewrite checklist bullet; retain the sourced explanation of URL-scanning risk in Risk assessment. Do not add a control row.
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: The checklist tells readers to check Settings Job History, but the table has no settings-job monitoring row. | Found: Check Settings Job History in the Pro Management portal to confirm platform changes reached each device. ... The controls table contains no Settings Job History row. | Fix: Remove the Settings Job History checklist bullet, or move the verified descriptive sentence 'Settings Job History shows the stage of settings changes' to the governance notes, citing https://learn.microsoft.com/microsoftteams/rooms/pro-portal-settings. Do not add a control row.
-->
