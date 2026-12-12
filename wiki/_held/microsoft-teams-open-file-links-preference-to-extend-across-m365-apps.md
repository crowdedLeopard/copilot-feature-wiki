---
title: "Microsoft Teams: file open preference carries over to classic Outlook, Word, Excel and PowerPoint on Windows"
slug: "microsoft-teams-open-file-links-preference-to-extend-across-m365-apps"
roadmapId: 471000
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "A user's Teams choice of how cloud Word, Excel and PowerPoint links open (browser, desktop app or Teams) is planned to apply in classic Outlook and the Office apps on Windows. Tell users and helpdesk; no admin switch for it is documented."
status: "rolling-out"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "May CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "unknown"
  notes: "No licence specific to this change is published. A Microsoft troubleshooting page says the Desktop app choice in the Teams File open preference setting needs an Office 365 E3 or E5 licence that includes the O365ProPlusRetail product ID."
audiences: ["m365-admin","service-owner","change-adoption","end-user"]
tags: ["teams","microsoft-365-apps","outlook","word","excel","powerpoint","onedrive","sharepoint","group-policy"]
sources:
  - title: "Microsoft 365 Roadmap item 471000"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=471000"
    kind: "roadmap"
  - title: "Enabling Open in Desktop Setting by Group Policy"
    url: "https://learn.microsoft.com/microsoft-365-apps/group-policies/enable-open-in-desktop-group-policy"
    kind: "learn"
  - title: "The \"Desktop app\" option is missing when trying to edit an Office file in Teams"
    url: "https://learn.microsoft.com/troubleshoot/microsoftteams/files/desktop-app-option-missing"
    kind: "learn"
  - title: "Set-CsTeamsFilesPolicy"
    url: "https://learn.microsoft.com/powershell/module/microsoftteams/set-csteamsfilespolicy?view=teams-ps"
    kind: "learn"
videos: []
related: ["group-policy","microsoft-teams-open-message-links-in-new-window","microsoft-teams-standardized-preview-experience-for-word-powerpoint-and-excel-files"]
controls:
  - governs: "Default app for OneDrive and SharePoint Office file links opened from classic Outlook and Office apps on Windows"
    scope: "user"
    ui: null
    api:
      kind: "other"
      call: "HKEY_CURRENT_USER\\software\\policies\\microsoft\\office\\16.0\\common\\internet linksopenrightdefaultsettingisnative = 1 (REG_DWORD)"
      docs: "https://learn.microsoft.com/microsoft-365-apps/group-policies/enable-open-in-desktop-group-policy"
    note: "Open in Desktop Group Policy: 1 opens in desktop apps, 0 in a browser. A preference the user sets in the app overrides it. Not documented as governing the Teams preference."
  - governs: "Tenant setting for the Teams file open preference or its extension to Microsoft 365 apps"
    scope: "tenant"
    ui: null
    api: null
    note: "The Teams files policy reference lists no parameter for the file open preference."
confidence: "medium"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2025-05-06T23:15:04"
changes:
  - date: "2026-12-12"
    note: "New briefing: Teams file open preference extends to classic Outlook, Word, Excel and PowerPoint on Windows, with the Open in Desktop Group Policy setting and its override rule."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 47 statements contradicted, 5 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-12"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 47
  confirmed: 42
  unconfirmed: 5
  contradicted: 0
  attempts: 1
  hash: "2b82e32b03a932c2a2d21a2555b4c0ec"
---

## What's changing

Microsoft plans to make the Teams file open preference apply beyond Teams. In Teams, a user chooses whether links to cloud-hosted Word, Excel and PowerPoint files open in a browser, in the desktop apps or directly in Teams. The roadmap item states that this preference "will extend to across Microsoft 365 apps starting with classic Outlook, Word, Excel and PowerPoint", to make opening files consistent on Windows PCs and devices.

The roadmap item describes the user's Teams preference extending to the other apps and names no admin step; users "will still be able to choose" their Teams preference separately if they want different behaviour. Microsoft Learn does not describe the extension itself at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description. Learn does document the related **Open in Desktop** Group Policy setting for the same apps, covered under the controls below.

The roadmap record lists the item as **Rolling out**, for General Availability and Targeted Release, on Desktop, in the Worldwide (Standard Multi-Tenant) cloud, with a target of May CY2025. That target is more than a year past and the status has not moved to Launched. No Message center post was supplied for this item.

## Why it matters

This changes where files open for people who never touched a setting in Outlook or Word. A user who once chose "Teams" or "Browser" for files in Teams may find that a SharePoint link in a classic Outlook email now opens the same way, and the first anyone hears of it is a helpdesk call. Expect the most questions from people who work in the desktop apps and chose a different option in Teams for convenience.

It also matters where the organisation already steers file opening. Microsoft documents an **Open in Desktop** Group Policy setting that makes these links open in the desktop apps by default, and states that a preference the user sets inside the application overrides that policy. Microsoft has not said whether a preference carried over from Teams counts as such a user preference, so organisations that rely on the policy should check behaviour on a test device rather than assume the policy still wins.

## Risk assessment

**Data exposure**
- No change to who can reach a file: the preference decides which app opens a OneDrive or SharePoint link, and the file's own permissions still apply.

**Security & identity**
- No new sign-in or permission is described. Organisations that set the Open in Desktop policy to Disabled so that links open in a browser should confirm whether a Teams preference of Desktop app now moves users to the desktop apps.

**Autonomy & actions**
- No change: the feature acts on a preference the user already set and takes no action of its own.

**Change & support**
- Links in classic Outlook, Word, Excel and PowerPoint may open in a different place from before, with no admin action. Microsoft Learn documents no tenant setting to stop the preference carrying over at the time of writing (December 2026), so communication is the main lever.
- The **Open in Desktop** Group Policy setting is overridden by a preference the user sets in the application; whether the carried-over Teams preference has the same effect is not documented.

## Cost and licensing

No licence or charge specific to this change is published, and the roadmap record names none. The one licensing statement Microsoft makes nearby is on the troubleshooting page for Teams files: the **Desktop app** option in the Teams **File open preference** setting needs the Teams desktop app for Windows or Mac, the Office desktop apps installed, and an Office 365 E3 or E5 licence that includes the O365ProPlusRetail product ID. Users without it may not see the desktop option at all.

The indirect cost is communication and helpdesk time when links start opening somewhere new, plus testing time where the Open in Desktop Group Policy setting is in use.

## Scope

- **Users:** people who set a file open preference in Teams and use classic Outlook, Word, Excel or PowerPoint on Windows. The roadmap item names those four apps as the start of the extension.
- **Files:** links to cloud-hosted Word, Excel and PowerPoint files.
- **Platforms:** Desktop, per the roadmap record; the description refers to Windows PCs and devices.
- **Clouds:** Worldwide (Standard Multi-Tenant) is the only cloud listed on the roadmap record.
- **Rollout:** General Availability and Targeted Release, status Rolling out, target May CY2025.
- **Prerequisite for the Desktop app choice:** the Teams desktop app, the Office desktop apps and an Office 365 E3 or E5 licence that includes O365ProPlusRetail, per Microsoft's troubleshooting page.

## Governance guidance

### Before rollout
- Check whether the Open in Desktop Group Policy setting (registry value linksopenrightdefaultsettingisnative) is deployed to Windows users, and note which way it is set.
- Test on a Windows device with a Targeted Release user: set a Teams file open preference and open a SharePoint link from classic Outlook and from Word, to see which wins over the policy.
- Brief the helpdesk that links in classic Outlook, Word, Excel and PowerPoint may follow the user's Teams file open preference.

### At rollout
- Tell users that the File open preference they chose in Teams is planned to apply in classic Outlook, Word, Excel and PowerPoint, and that, per the roadmap item, they can still choose the Teams preference separately.
- Point users who expect the desktop app but see only Teams or Browser to the licence and install prerequisites on the troubleshooting page.

### After rollout
- Track helpdesk tickets about files opening in the wrong app, and ask affected users which Teams File open preference they set.
- Recheck the Open in Desktop policy behaviour after Microsoft documents how it interacts with the carried-over preference.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Default app for OneDrive and SharePoint Office file links opened from classic Outlook and Office apps on Windows</strong><br><small>User</small><br><small class="controls__note">Open in Desktop Group Policy: 1 opens in desktop apps, 0 in a browser. A preference the user sets in the app overrides it. Not documented as governing the Teams preference.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>API</strong><br><code>HKEY_CURRENT_USER\software\policies\microsoft\office\16.0\common\internet linksopenrightdefaultsettingisnative = 1 (REG_DWORD)</code> <a href="https://learn.microsoft.com/microsoft-365-apps/group-policies/enable-open-in-desktop-group-policy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant setting for the Teams file open preference or its extension to Microsoft 365 apps</strong><br><small>Tenant</small><br><small class="controls__note">The Teams files policy reference lists no parameter for the file open preference.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The Open in Desktop setting is a Group Policy for Microsoft 365 apps on Windows. Its Learn page gives the registry value it writes and its scope (file links opened from classic Outlook, Word, Excel and PowerPoint), but not where it sits in the administrative templates or in Cloud Policy, and it states that a preference the user sets inside the application overrides it. It is today's way to set a default, not a lock, and it is not documented as governing the Teams preference or its extension.

The same page notes that this policy is independent of the SharePoint site admin setting to open files in the desktop app, which affects only files opened from the SharePoint or OneDrive web page.

The Teams files policy (Set-CsTeamsFilesPolicy) governs file entry points, the channel files tab, the default upload app and file sharing with external users; its reference lists no parameter for the file open preference.

## Open questions

- Does a file open preference carried over from Teams count as a user preference that overrides the Open in Desktop Group Policy setting? Watch the Open in Desktop Learn page.
- Will Microsoft add a tenant or policy setting to stop the Teams preference carrying over to classic Outlook, Word, Excel and PowerPoint? Watch Message center and the Teams admin documentation.
- Which other Microsoft 365 apps follow after the first four the roadmap names, and does the new Outlook for Windows join them?
- Why does the roadmap record still show Rolling out against a May CY2025 target, and has the rollout reached all Worldwide tenants?

<!-- rationale
risk: Low. The change alters which app opens a OneDrive or SharePoint file link, not who can open it; file permissions and storage are unchanged.
cost: Low. The only cost the sources show is communication and helpdesk time; licensing specific to this change is not yet published.
impact: Medium. Windows users who have set a Teams file open preference may see links in classic Outlook, Word, Excel and PowerPoint open somewhere other than before.
-->

<!-- verifier-findings (2026-12-12, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] front matter: defaultState; Why it matters; Risk assessment: Change & support / default: The extension is on by default and changes file opening without administrator action, including for users who never changed an Outlook or Word setting. | Found: Searched: '471000 Teams file open preference extends classic Outlook Word Excel PowerPoint automatically default'. Read roadmap, Open in Desktop and Teams file troubleshooting; none states the extension's rollout default. | Fix: Set defaultState to 'unknown'. Replace the first sentence of Why it matters with 'The roadmap plans to carry the Teams preference into classic Outlook, Word, Excel and PowerPoint, but does not state what happens on arrival.' Remove 'with no admin action' from Change & support.
- [unsupported, major] Risk assessment: Data exposure; rationale: risk / behaviour: The preference extension does not change who can reach or open a file. | Found: Searched: 'Teams file open preference Office desktop browser file permissions storage unchanged'. Read roadmap, Open in Desktop, Teams troubleshooting and Overview of Teams and SharePoint integration; none states that this extension leaves access unchanged. | Fix: Replace the Data exposure bullet with 'The roadmap describes a change to which app opens cloud-hosted Word, Excel and PowerPoint links; it does not describe changes to file access.' Replace the risk rationale with 'Low. The documented change concerns which app opens a cloud-hosted Office file link.'
- [unsupported, major] Risk assessment: Data exposure; rationale: risk / behaviour: The file's existing permissions remain unchanged and still apply to the extended preference. | Found: Searched: 'Teams file open preference permissions'; 'Teams file open preference Office desktop browser file permissions storage unchanged'. Read Overview of Teams and SharePoint integration, Open in Desktop and Teams file troubleshooting; none states permission preservation for this extension. | Fix: Remove 'and the file's own permissions still apply' from Data exposure and 'file permissions ... are unchanged' from the risk rationale. Use the replacement bullet and rationale given for the unchanged-access claim.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The feature takes no action of its own. | Found: Searched: 'Teams file open preference extension permissions storage autonomy default on automatically rollout'. Read roadmap, Open in Desktop, Desktop app option missing and relevant TeamsJS excerpts; none states that the extension takes no action of its own. | Fix: Replace the Autonomy & actions bullet with 'The roadmap describes carrying the user's file open preference into other apps; it does not describe autonomous actions.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model / licensing: The licensing model is unknown. | Found: To use Microsoft 365 Apps, your users need the appropriate license. | Fix: Set licensing.model to 'included'. Add to its notes: 'Microsoft 365 Apps requires the appropriate Microsoft 365 Apps licence; no licence specific to the preference extension is published.' Cite https://learn.microsoft.com/microsoft-365-apps/licensing-activation/overview-licensing-activation-microsoft-365-apps and retain the separately documented E3/E5 prerequisite for the Teams Desktop app option. | Source: https://learn.microsoft.com/microsoft-365-apps/licensing-activation/overview-licensing-activation-microsoft-365-apps
- [unsupported, minor] rationale: risk / behaviour: File storage is unchanged by the preference extension. | Found: Searched: 'Teams file open preference Office desktop browser file permissions storage unchanged'. Read roadmap and Overview of Teams and SharePoint integration; neither states that this extension leaves storage unchanged. | Fix: Remove 'storage are unchanged' from the risk rationale. Replace the rationale with 'Low. The documented change concerns which app opens a cloud-hosted Office file link.'
-->
