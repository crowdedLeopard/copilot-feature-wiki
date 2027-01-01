---
title: "Microsoft Teams mobile: choose different ringtones for normal, forwarded and delegated calls"
slug: "microsoft-teams-set-new-ringtones-in-teams-mobile"
roadmapId: 491438
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams on iOS and Android lets users pick different ringtones for different types of incoming call, including forwarded and delegated calls for Teams Phone users. Each user makes the choice; no administrator action is needed."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Android","iOS"]
targetDate: "June CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "none"
licensing:
  model: "included"
  notes: "Microsoft's Teams Calling features page lists Distinctive ring alerts among the features Microsoft Teams Enterprise provides. Call delegation and call forwarding to people or numbers are Teams Phone features on the same page, and the roadmap ties the forwarded and delegated ringtones to users with Microsoft Teams Phone."
audiences: ["m365-admin","service-owner","end-user"]
tags: ["teams","teams-phone","mobile","notifications","delegation","calling-policy","android","ios","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap: Microsoft Teams: Set New Ringtones in Teams Mobile"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=491438"
    kind: "roadmap"
  - title: "Teams Calling features"
    url: "https://learn.microsoft.com/microsoftteams/here-s-what-you-get-with-phone-system"
    kind: "learn"
  - title: "Configure call forwarding and delegation settings"
    url: "https://learn.microsoft.com/microsoftteams/user-call-settings"
    kind: "learn"
  - title: "Calling policies in Teams"
    url: "https://learn.microsoft.com/microsoftteams/teams-calling-policy"
    kind: "learn"
  - title: "Set-CsTeamsCallingPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy"
    kind: "learn"
videos: []
related: ["calling-policy","microsoft-teams-manage-call-groups-on-mobile","microsoft-teams-decline-a-call-with-a-message-on-mobile","microsoft-teams-multi-line-calling-on-teams-mobile"]
controls:
  - governs: "Tenant or policy setting for which ringtones users can choose on Teams mobile"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft documents ringtone choice as a per-user feature (Distinctive ring alerts)."
  - governs: "Whether users can set up call delegation, which produces delegated calls"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Voice > Calling policies > policy > Delegation for inbound and outbound calls"
      docs: "https://learn.microsoft.com/microsoftteams/user-call-settings"
    api:
      kind: "powershell"
      call: "Set-CsTeamsCallingPolicy -Identity <policy name> -AllowDelegation $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy"
    note: "On by default. Governs delegation, not the ringtone. Call delegation is included with Teams Phone."
  - governs: "Whether users can forward or simultaneously ring calls to people in the organisation"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Voice > Calling policies > policy > Edit > Call forwarding and simultaneous ringing to people in your organization"
      docs: "https://learn.microsoft.com/microsoftteams/teams-calling-policy"
    api:
      kind: "powershell"
      call: "Set-CsTeamsCallingPolicy -Identity <policy name> -AllowCallForwardingToUser $false"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy"
    note: "On by default. Governs forwarding, not the ringtone."
confidence: "medium"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2025-06-13T22:15:41"
changes:
  - date: "2026-12-12"
    note: "New briefing: per-call-type ringtones on Teams mobile, licensing from the Teams Calling features page, and the calling policy controls for delegation and forwarding."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 33 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 34 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 35 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 38 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 38
  confirmed: 37
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "2c5bd1282029ba9aaf53c1ce3d39de0a"
---

## What's changing

Teams on iOS and Android lets users choose different ringtones for different types of incoming call. The roadmap item says this lets users "customize and select different sounds for various types of calls" so that they can tell incoming communications apart, and that for users with Microsoft Teams Phone it also covers forwarded and delegated calls.

Microsoft Learn describes the capability under the name **Distinctive ring alerts** on its [Teams Calling features](https://learn.microsoft.com/microsoftteams/here-s-what-you-get-with-phone-system) page: it "lets users choose separate ringtones for normal calls, forwarded calls, and delegated calls so they can distinguish the type of call". That page covers Teams clients in general and does not describe the mobile release separately. The roadmap describes a choice each user makes.

The roadmap item is **Rolling out**, released as General Availability, with a target of June CY2025, for Android and iOS. It lists Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD.

## Why it matters

For most tenants this is a user convenience with no governance decision attached. It is most useful for managers and their assistants: Teams call delegation (shared line appearance) and forwarding both send someone else's calls to a person's phone, and a separate ringtone lets the delegate know before answering whether the call is for them or for their manager.

If nobody acts, users who want different ringtones set them in their own app. Microsoft documents no tenant setting for ringtones in Teams calling policies at the time of writing (December 2026), so the relevant documented controls are the ones that decide whether forwarded and delegated calls happen at all.

## Risk assessment

**Data exposure**
- No change described: the roadmap and the Teams Calling features page present this as a choice of sound for each type of call.

**Security & identity**
- No change described: neither the roadmap nor Microsoft Learn describes a new sign-in, permission or delegation for this feature. Who can receive calls on someone else's behalf is still set by delegation and forwarding, governed by the calling policy settings **Delegation for inbound and outbound calls** and **Call forwarding and simultaneous ringing to people in your organization**.

**Autonomy & actions**
- No change described: the roadmap and Microsoft Learn describe only the choice of sound an incoming call plays.

**Change & support**
- Expect a small number of helpdesk questions from delegates and managers on mobile about where to set the new ringtones and why a forwarded or delegated call sounds different.
- GCC High and DoD tenants may see differences: the roadmap lists both clouds, while the Teams Calling features page lists "Call settings for secondary ringer, voicemail, and enhanced delegation" among capabilities not yet available in GCC High and DoD.

## Cost and licensing

The [Teams Calling features](https://learn.microsoft.com/microsoftteams/here-s-what-you-get-with-phone-system) page lists **Distinctive ring alerts** in its table of features that Microsoft Teams Enterprise provides, so the capability comes with the Teams licence. The page does not split the feature by client platform.

The roadmap ties the forwarded and delegated part to users with Microsoft Teams Phone. On the same page, **Call delegation** and **Call forwarding options and simultaneous ring** are marked as needing the Teams Phone licence, while **Member of call group or call delegation** (answering calls for a colleague as a call group member or delegate) is marked as available with Microsoft Teams Enterprise. [Configure call forwarding and delegation settings](https://learn.microsoft.com/microsoftteams/user-call-settings) states that call delegation is included with Teams Phone.

The indirect cost is user communication and helpdesk time.

## Scope

- **Who:** Teams users on iOS and Android. Forwarded and delegated call ringtones apply to users with Microsoft Teams Phone, per the roadmap.
- **Platforms:** Android and iOS, per the roadmap.
- **Clouds:** the roadmap lists Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD. The Teams Calling features page lists call settings for secondary ringer, voicemail and enhanced delegation as not yet available in GCC High and DoD.
- **Configuration:** each user chooses ringtones in their own app; Microsoft documents no setting for the choice in Teams calling policies or the Teams PowerShell module at the time of writing (December 2026).
- **Prerequisites for delegated calls:** delegation must be allowed by the user's calling policy, which [Configure call forwarding and delegation settings](https://learn.microsoft.com/microsoftteams/user-call-settings) says is turned on by default.

## Governance guidance

### Before rollout
- Identify managers and assistants who use call delegation on mobile, using the user's Voice tab in the Teams admin center or Get-CsUserCallingSettings, so that support staff know who will benefit.
- Confirm whether delegation and forwarding are allowed in the calling policies those users hold (Voice > Calling policies).

### At rollout
- Tell delegates and managers that Teams mobile can play a different ringtone for forwarded and delegated calls, and where they choose it in the app.
- Brief the helpdesk that ringtone choice is a per-user setting, for which Microsoft documents no calling policy setting.

### After rollout
- Check with GCC High and DoD users whether the forwarded and delegated ringtone options appear on mobile, given the cloud note on the Teams Calling features page.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant or policy setting for which ringtones users can choose on Teams mobile</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft documents ringtone choice as a per-user feature (Distinctive ring alerts).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users can set up call delegation, which produces delegated calls</strong><br><small>User</small><br><small class="controls__note">On by default. Governs delegation, not the ringtone. Call delegation is included with Teams Phone.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Calling policies › policy › Delegation for inbound and outbound calls <a href="https://learn.microsoft.com/microsoftteams/user-call-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsCallingPolicy -Identity &lt;policy name&gt; -AllowDelegation $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can forward or simultaneously ring calls to people in the organisation</strong><br><small>User</small><br><small class="controls__note">On by default. Governs forwarding, not the ringtone.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Voice › Calling policies › policy › Edit › Call forwarding and simultaneous ringing to people in your organization <a href="https://learn.microsoft.com/microsoftteams/teams-calling-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsCallingPolicy -Identity &lt;policy name&gt; -AllowCallForwardingToUser $false</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamscallingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft documents ringtone choice as a user setting. The calling policy settings list and the Set-CsTeamsCallingPolicy reference contain no ringtone setting at the time of writing (December 2026), so the table's first row is a gap.

The other rows control whether forwarded and delegated calls reach a user at all. They do not set or restrict ringtones. Turning delegation off removes delegated calls for that user; [Configure call forwarding and delegation settings](https://learn.microsoft.com/microsoftteams/user-call-settings) warns that when you turn off delegation for a user you also need to clean up their delegation relationships in the Teams admin center to avoid incorrect call routing.

## Open questions

- Does a ringtone chosen on Teams mobile carry over to Teams desktop, or is it set separately on each device? Watch the Teams end-user help for call settings.
- Are the forwarded and delegated ringtone options available on mobile in GCC High and DoD, which the roadmap lists but the Teams Calling features page excludes for related call settings?
- Do forwarded and delegated calls start with a different sound by default after the update, or does every call keep the current ringtone until the user changes it?
- Will Microsoft add a policy to set or lock ringtones for managed or shared mobile devices? Watch Message center and the calling policy reference.

<!-- rationale
risk: Low. The change is the sound an incoming call plays, chosen by each user; neither the roadmap nor Microsoft Learn describes any new data access or sharing.
cost: Low. Microsoft lists distinctive ring alerts among the calling features of the Microsoft Teams Enterprise licence; forwarded and delegated calls come from Teams Phone features. The cost the sources show is telling users about it.
impact: Low. Only mobile users who choose new ringtones notice, most usefully managers and assistants who share calls through delegation or forwarding.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Cost and licensing: Member of call group or call delegation / licensing: The feature table marks answering a colleague's calls as a call group member or delegate as available with Microsoft Teams Enterprise. | Found: Member of call group or call delegation ... Lets users answer incoming calls for a colleague if they are designated as a member of that colleague's call group, or designated as a call delegate. ... checkmark for yes | Fix: After this sentence add: "Microsoft's Configure call forwarding and delegation settings page gives different guidance: in its manager-and-assistant example, both must have a Teams Phone licence (https://learn.microsoft.com/microsoftteams/user-call-settings)." | Source: https://learn.microsoft.com/microsoftteams/here-s-what-you-get-with-phone-system
- [contradicted, minor] Governance guidance: Before rollout, first bullet; Governance controls / consistency: The checklist asks readers to inventory delegation relationships using a control that has no controls-table row. | Found: Identify managers and assistants who use call delegation on mobile, using the user's Voice tab in the Teams admin center or Get-CsUserCallingSettings. ... Table: ringtone-policy gap; permission to set up delegation; permission to forward or simultaneously ring calls. | Fix: Remove the first Before rollout bullet, which asks readers to inventory delegation relationships using a control not represented in the table.
-->
