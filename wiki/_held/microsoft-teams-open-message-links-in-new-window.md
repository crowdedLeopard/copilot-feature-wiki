---
title: "Microsoft Teams: open links from chat and channel messages in a new window"
slug: "microsoft-teams-open-message-links-in-new-window"
roadmapId: 565220
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams on Desktop and Mac lets users open a link in a chat or channel message in a new window, from More options or with Ctrl/Cmd + click. It is launched; Microsoft documents no admin setting, so the task is to brief users and the service desk."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop","Mac"]
targetDate: "July CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "none"
licensing:
  model: "included"
  notes: "The Microsoft Teams service description says Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU. No licence, price or meter specific to opening message links in a new window is published."
audiences: ["m365-admin","service-owner","end-user"]
tags: ["teams","channels","macos","malicious-url-protection","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap item 565220"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=565220"
    kind: "roadmap"
  - title: "Malicious URL protection in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/malicious-url-protection-teams"
    kind: "learn"
  - title: "Set-CsTeamsMessagingConfiguration"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration"
    kind: "docs"
  - title: "Teams settings and policies reference"
    url: "https://learn.microsoft.com/microsoftteams/settings-policies-reference"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
videos: []
related: ["microsoft-teams-pop-out-calls-into-a-new-browser-window","microsoft-defender-for-office-365-introducing-a-new-url-click-alert-in-teams-via-microsoft"]
controls:
  - governs: "Whether users can open message links in a new window (tenant or per-user switch)"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for this option at the time of writing (December 2026)."
  - governs: "Whether Teams warns users about potentially malicious URLs in chat, channel and meeting messages"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Messaging > Messaging settings > Messaging safety > Malicious URL protection"
      docs: "https://learn.microsoft.com/microsoftteams/malicious-url-protection-teams"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMessagingConfiguration -UrlReputationCheck Enabled"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration"
    note: "Existing control for links in all Teams messages, not specific to this feature. Displays warnings; doesn't block URLs on click. Enabled by default."
confidence: "low"
created: "2026-12-08"
updated: "2026-12-08"
roadmapModified: "2026-08-25T23:13:41"
changes:
  - date: "2026-12-08"
    note: "New briefing: Teams Desktop and Mac users can open message links in a new window; no admin setting is documented."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 38 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-08"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 38
  confirmed: 36
  unconfirmed: 2
  contradicted: 0
  attempts: 1
  hash: "9cee95e461078266a946a252a7135e57"
---

## What's changing

Microsoft Teams adds a way to open a link from a chat or channel message in a new window, so the linked content and the conversation can be seen side by side. The roadmap item states that users reach it through the **More options** menu or with Ctrl + click (Cmd + click on Mac).

Microsoft Learn does not describe this feature at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description. The roadmap does not say whether the new window is a Teams window or a browser window, or which kinds of link the option covers.

The roadmap item lists the feature as **Launched**, with a target of July CY2026, for General Availability and Targeted Release, on Desktop and Mac.

## Why it matters

For most tenants this is a convenience change. The roadmap presents it as an option each user picks when opening a link, and nothing in its description says that a plain click on a link changes behaviour, so a user who never uses the option sees no difference. Expect a small number of how-to questions rather than configuration work.

The service-owner interest is in link safety. Malicious URL protection in Teams already scans URLs shared in chats and channels and shows warnings in the conversation. What is still open is how those warnings and any Safe Links time-of-click check behave when a link is opened through the new option, which is worth a quick test rather than an assumption.

## Risk assessment

**Data exposure**
- No change: the roadmap describes a new way to open links that are already in a conversation, not access to new content.

**Security & identity**
- Malicious URL protection scans URLs shared in Teams chats, channels and meeting messages and displays warnings to the sender and recipients; its page says it doesn't block URLs on click (row 2 of the controls table).
- Safe Links for Teams blocks URLs at the time of click and requires a Microsoft Defender for Office 365 Plan 1 or Plan 2 licence. How time-of-click checks behave for a link opened in a new window is an open question below.

**Autonomy & actions**
- No change: the user opens each link; nothing acts on its own.

**Change & support**
- Users on Desktop and Mac get a new entry in **More options** and a Ctrl/Cmd + click shortcut. Microsoft Learn documents no setting to turn the option off (row 1), so support is a matter of explaining it.

## Cost and licensing

- **Licence:** the Microsoft Teams service description says Teams can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU. The option is part of the Teams desktop and Mac clients, and the roadmap item names no separate licence.
- **Meter:** Microsoft publishes no meter, price or licence specific to this feature at the time of writing (December 2026).
- **Indirect cost:** the time to tell users and service desk staff about the new option.
- Safe Links, mentioned under risk, needs Microsoft Defender for Office 365 Plan 1 or Plan 2; that is an existing product, not a cost of this feature.

## Scope

- **Users:** Teams users on the platforms the roadmap lists, Desktop and Mac. Teams on the web and on mobile are not listed on the roadmap item.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists them.
- **Release phase:** General Availability and Targeted Release; status Launched.
- **Roles:** no admin role is involved, because Microsoft Learn documents no admin setting for the feature.
- **Prerequisites:** none are stated beyond the Teams client on Desktop or Mac.

## Governance guidance

### Before rollout
- Brief service desk staff that Teams on Desktop and Mac can open a message link in a new window from **More options** or with Ctrl/Cmd + click.
- Check that **Malicious URL protection** is turned on in the Teams admin center under Messaging > Messaging settings > Messaging safety, if yours is an existing tenant or a GCC, GCC High or DoD tenant.

### At rollout
- Open a test link from a chat and from a channel post with **More options** and with Ctrl/Cmd + click, on Desktop and on Mac, and record whether it opens in a Teams window or a browser.
- Note in the service desk knowledge base which window type users should expect, based on that test.

### After rollout
- Watch Message center and the Teams admin release notes for documentation or an admin setting for this option.
- Add the option to user guidance on comparing content side by side if the service desk sees questions about it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can open message links in a new window (tenant or per-user switch)</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for this option at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Teams warns users about potentially malicious URLs in chat, channel and meeting messages</strong><br><small>Tenant</small><br><small class="controls__note">Existing control for links in all Teams messages, not specific to this feature. Displays warnings; doesn't block URLs on click. Enabled by default.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Messaging › Messaging settings › Messaging safety › Malicious URL protection <a href="https://learn.microsoft.com/microsoftteams/malicious-url-protection-teams" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMessagingConfiguration -UrlReputationCheck Enabled</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmessagingconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no Teams admin center setting or PowerShell parameter for opening message links in a new window at the time of writing (December 2026). The Teams settings and policies reference lists **URL previews** among messaging policy settings, which controls automatic URL previewing, but nothing about how links open.

Malicious URL protection is a tenant-level setting. Its page says that for new tenants it is included as part of Teams baseline security protection and doesn't require admin configuration, and that for existing tenants and GCC, GCC High and DoD tenants admins can turn it off or on in the Teams admin center, where it's enabled by default. It applies to URLs in Teams messages generally; it is listed here as the existing link-safety control, not as a control over this feature.

## Open questions

- Does the new window open the link inside Teams or in the user's browser? Watch the Teams release notes and Microsoft Support articles for Teams.
- Which links does the option cover: web links only, or also files and links to other Teams content?
- Do Safe Links time-of-click checks and malicious URL protection warnings apply in the same way when a link is opened in a new window?
- Will Microsoft add an admin setting to turn the option off, or bring it to Teams on the web and mobile? Watch Message center and the roadmap item.

<!-- rationale
risk: Low. The roadmap describes a new way to open links already in a conversation, chosen by the user each time; the roadmap describes no access to new data and no automated action.
cost: Low. Microsoft publishes no licence or meter specific to this feature; it sits inside Teams, which is licensed through qualifying Microsoft 365 offerings or a standalone SKU. The only cost shown is telling users about it.
impact: Low. Desktop and Mac users see a new option, but nothing in the roadmap description says a plain click on a link behaves differently, so only people who choose the option notice a change.
-->

<!-- verifier-findings (2026-12-08, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Scope: Roles / role: No administrator role is involved because no administrator setting is documented for the feature. | Found: Searched: "Teams" "open message links" roles prerequisites admin. Read Teams administrator-role results and the cited settings and cmdlet references. No source states that no administrator role is involved; an undocumented switch does not establish that conclusion. | Fix: Replace the Roles bullet with: '**Roles:** no administrator role specific to configuring this new-window option is documented at the time of writing (December 2026).'
- [unsupported, blocker] Why it matters; rationale: impact / default: A user who does not use the new option sees no difference, and only people who choose it notice a change. | Found: Searched: Teams "open" "links" "new window" "click" default existing behavior. Read roadmap and Web links from Outlook and Teams open in Microsoft Edge in side-by-side view. Neither states that this release leaves plain-click behaviour or other users' experience unchanged. | Fix: In Why it matters, replace the sentence ending 'sees no difference' with: 'The roadmap describes a menu option and a shortcut, but does not state whether ordinary link clicks change behaviour.' Replace the impact rationale with: 'Low. The roadmap describes a user-selected option for opening message links in a new window.'
-->
