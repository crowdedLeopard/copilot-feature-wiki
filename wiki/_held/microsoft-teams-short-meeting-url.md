---
title: "Microsoft Teams: shorter meeting join links"
slug: "microsoft-teams-short-meeting-url"
roadmapId: 381953
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Teams meeting join links move to a shorter format with fewer symbols. Microsoft documents no admin setting for it; check custom apps and scripts that read Teams links, including Azure Communication Services apps, which need updated SDKs."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Android","Desktop","iOS","Mac","Teams and Surface Devices","Web"]
targetDate: "February CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Meetings are listed as available in Teams Business and Enterprise plans, GCC, GCC High, DoD and Education in the Microsoft Teams service description. Nothing specific to the short link format is published there."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","sharing","integration","user-experience","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap: Microsoft Teams: Short meeting URL"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=381953"
    kind: "roadmap"
  - title: "What's new in Azure Communication Services"
    url: "https://learn.microsoft.com/azure/communication-services/whats-new"
    kind: "learn"
  - title: "Get onlineMeeting"
    url: "https://learn.microsoft.com/graph/api/onlinemeeting-get"
    kind: "learn"
  - title: "Quickstart: Join your chat app to a Teams meeting"
    url: "https://learn.microsoft.com/azure/communication-services/quickstarts/chat/meeting-interop"
    kind: "learn"
  - title: "Microsoft Teams service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/teams-service-description"
    kind: "learn"
  - title: "Customize meeting invitations (IT admins)"
    url: "https://learn.microsoft.com/microsoftteams/customize-meeting-invitations"
    kind: "learn"
  - title: "Footer text added to Teams meeting invitations (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingconfiguration"
    kind: "learn"
videos: []
related: ["microsoft-teams-admin-setting-for-simpler-meeting-passcodes-numeric-only","outlook-teams-meeting-options"]
controls:
  - governs: "Which format Teams uses for meeting join links (short or long)"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting for the link format at the time of writing (December 2026)."
  - governs: "Footer text added to Teams meeting invitations"
    scope: "tenant"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting settings > Email invitation > Footer"
      docs: "https://learn.microsoft.com/microsoftteams/customize-meeting-invitations"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingConfiguration -CustomFooterText <String>"
      docs: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingconfiguration"
    note: "Existing invitation setting, alongside Logo URL, Privacy and security URL and Help URL. It does not change the join link format."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-03-04T00:15:19"
changes:
  - date: "2026-12-07"
    note: "New briefing: shorter Teams meeting join links, the Azure Communication Services SDK update they need, and the absence of a tenant setting for the format."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 34 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-07"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 34
  confirmed: 31
  unconfirmed: 3
  contradicted: 0
  attempts: 1
  hash: "e10a795bd23f1775e5815585b680e8fd"
---

## What's changing

Microsoft Teams meeting join links get a shorter format. The roadmap item states that Microsoft is "making meeting URL shorter and removing unnecessary symbols/info from there to make it more convenient for sharing". Microsoft Learn does not describe the Teams-side change at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description. Microsoft has not stated what happens to links already issued, or whether both formats are accepted.

Microsoft's developer documentation does acknowledge the new format. The Azure Communication Services (Microsoft's platform for building custom calling apps that can join Teams meetings) release notes describe "the new short URL format for Microsoft Teams, now supported by Azure Communication Services" and say that "developers need to update their SDKs to take advantage of it". The Microsoft Graph reference for getting an online meeting notes that the format of `joinWebUrl` "might differ from the following examples, depending on how the URLs were obtained".

The roadmap item is Launched, with a target of February CY2025, in General Availability and Targeted Release. It lists Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, on Android, Desktop, iOS, Mac, Teams and Surface Devices, and Web.

## Why it matters

For most people this is a cosmetic change to a link they click rather than read. The service-owner angle is anything in the tenant that reads or parses Teams join links rather than simply opening them: custom booking or contact-centre apps built on Azure Communication Services, scripts that pull a meeting's chat thread ID out of the link, and mail or web-filtering rules written for the long pattern. Microsoft's Azure Communication Services chat quickstart shows a link of the `https://teams.microsoft.com/l/meetup-join/...` form and says "If your Teams link has a different format, you need to retrieve the thread ID using the Graph API", which is what code that parsed the old format has to do instead.

Microsoft has not stated what happens on arrival, or whether the format can be chosen. Because the roadmap item is marked Launched, check now whether any in-house integration still assumes the long format, and update the guidance users rely on to recognise a genuine Teams invitation.

## Risk assessment

**Data exposure**
- No change documented: the roadmap describes the link's format, not what a meeting shares or who is admitted.

**Security & identity**
- No change to sign-in or identity is documented. Phishing-awareness material that teaches users what a genuine Teams link looks like may show the long format and need updating.

**Autonomy & actions**
- No change: the feature takes no actions on its own.

**Change & support**
- Apps built on Azure Communication Services need an updated SDK to use the short format, according to the service's release notes; an app on an older SDK is the likeliest source of "link not recognised" tickets.
- Code that extracts the chat thread ID from a join link needs another route: the Azure Communication Services quickstart says to retrieve it with the Graph API when the link has a different format.
- Microsoft Learn documents no tenant setting to keep the long format at the time of writing (December 2026), so fixes land in the integrations, not in Teams.

## Cost and licensing

**Licence.** Teams meetings are part of the Teams licence. The [Microsoft Teams service description](https://learn.microsoft.com/office365/servicedescriptions/teams-service-description) says Teams "can be licensed as part of qualifying Microsoft 365 offerings or as a standalone SKU", and its feature table lists Meetings as available in Teams Business plans, Teams Enterprise plans, GCC, GCC High, DoD and Education. The service description publishes no separate licence or charge for the link format.

**Indirect cost.** Developer time to move Azure Communication Services apps to an SDK that supports the short format, and to change any script that parses join links. Admin time to test link handling and refresh user guidance.

## Scope

- **Users:** Teams meeting organisers and anyone they send a join link to. The roadmap item does not narrow this further.
- **Licences:** the Teams plans that include Meetings, per the Teams service description.
- **Roles:** no admin role is involved, as Microsoft documents no setting for the link format.
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, as the roadmap record lists them.
- **Platforms:** Android, Desktop, iOS, Mac, Teams and Surface Devices, and Web.
- **Release phase:** General Availability and Targeted Release; status Launched, target February CY2025.
- **Integrations:** Azure Communication Services apps need an updated SDK to use the short format.

## Governance guidance

### Before rollout
- List apps built on Azure Communication Services that join Teams meetings by link, and ask their owners to confirm the SDK version supports the short URL format.
- Find scripts, flows and line-of-business apps that extract the thread ID or other values from a join link, and move them to the Microsoft Graph onlineMeeting resource.
- Check mail-flow, web-filter and link-scanning rules written for the long `teams.microsoft.com/l/meetup-join/` pattern and confirm the short format passes them.

### At rollout
- Schedule a test meeting and open its link from Outlook, the Teams clients and each custom or partner join path you support.
- Update phishing-awareness and user guidance that shows what a genuine Teams join link looks like.
- Check that invitation content set under Teams admin center > Meetings > Meeting settings > Email invitation still reads correctly beside the new link.

### After rollout
- Route helpdesk reports of join links not recognised in custom or partner apps to the app owner, with the Azure Communication Services SDK note.
- Watch Message center for any notice about the long link format being retired.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which format Teams uses for meeting join links (short or long)</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting for the link format at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Footer text added to Teams meeting invitations</strong><br><small>Tenant</small><br><small class="controls__note">Existing invitation setting, alongside Logo URL, Privacy and security URL and Help URL. It does not change the join link format.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting settings › Email invitation › Footer <a href="https://learn.microsoft.com/microsoftteams/customize-meeting-invitations" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingConfiguration -CustomFooterText &lt;String&gt;</code> <a href="https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsmeetingconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no Teams admin center setting and no Teams PowerShell parameter that chooses the meeting link format at the time of writing (December 2026). The Email invitation settings, and `Set-CsTeamsMeetingConfiguration`, govern the logo, privacy and security link, help link and footer added to invitations, not the join link itself. The invitation page says to wait an hour or so for changes to propagate.

## Open questions

- Do join links issued in the long format before the change keep working, and for how long? Watch Message center.
- Does the short format apply to existing recurring meetings, or only to meetings scheduled after the change?
- Which Azure Communication Services SDK versions are the first to accept short links? Watch the Azure Communication Services release notes.
- Will Microsoft offer a tenant setting to keep the long format for organisations whose integrations depend on it?
- Does the short link still carry the tenant and organiser details that the long link's context parameter held, for tools that read them?

<!-- rationale
risk: Low. The roadmap describes a change to the format of the join link only; the exposure is in-house integrations that parse the old long format, not data or access.
cost: Low. Teams meetings come with the Teams licence; the cost is developer and admin time, as Azure Communication Services apps need an updated SDK to use the short format.
impact: Medium. Most users simply click the link; the people who notice are those who copy and share links, and the owners of apps and scripts that read Teams join links.
-->

<!-- verifier-findings (2026-12-07, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The feature takes no actions on its own. | Found: Searched: Teams shorter meeting URL format admin role autonomous actions sign-in identity context Tid Oid. Read roadmap and ACS short URL release note; they describe shortening and SDK support, not an explicit absence of autonomous actions. | Fix: Replace 'No change: the feature takes no actions on its own.' with 'No autonomous action is described in the roadmap item.'
- [unsupported, blocker] Scope: Roles / role: No admin role is involved because no setting for the link format is documented. | Found: Searched: Teams shorter meeting URL format admin role autonomous actions sign-in identity context Tid Oid. Read invitation settings, Set-CsTeamsMeetingConfiguration and Graph Get onlineMeeting. No source states that no admin role is involved; absence of a format setting does not establish that. | Fix: Replace the Roles bullet with '**Roles:** Microsoft has not documented an admin role for configuring the meeting link format at the time of writing (December 2026).' Do not conclude that no admin role is involved from the absence of a documented setting.
- [unsupported, major] Open questions: context parameter / behaviour: The long link's context parameter held tenant and organiser details. | Found: Searched: Teams meeting join URL context Tid tenant Oid organizer; Teams meeting URL context parameter Tid Oid organizer tenant identifiers short format. Read Graph Get onlineMeeting examples and chat quickstart; examples show context keys, but no passage defines them as tenant and organiser details | Fix: Remove the final Open questions bullet about tenant and organiser details in the long link's context parameter; the cited pages do not state that premise.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: Azure Communication Services explanation / behaviour: Azure Communication Services enables custom calling applications to join Teams meetings. | Found: Azure Communication Services can be used to build applications that enable users to join and participate in Teams meetings. | Fix: Add https://learn.microsoft.com/azure/communication-services/concepts/join-teams-meeting to sources for the explanation of Azure Communication Services. | Source: https://learn.microsoft.com/azure/communication-services/concepts/join-teams-meeting
-->
