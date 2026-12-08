---
title: "Outlook: Copilot settings page in classic Outlook for Windows"
slug: "outlook-copilot-settings-in-classic-outlook-for-windows"
roadmapId: 561491
topic: "modern-work"
products: ["Outlook"]
summary: "Classic Outlook for Windows gains a Copilot settings entry on the File menu where users view and adjust their Copilot preferences. No admin action is required; tell help desk and users where the settings now live."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "July CY2026"
previewDate: "July CY2026"
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "mixed"
  notes: "No licence specific to the settings page is published. Under the Microsoft Copilot requirements page, Copilot Chat needs no Microsoft Copilot licence, while the full Microsoft Copilot experience needs a per-user Microsoft Copilot licence."
audiences: ["m365-admin","service-owner","end-user","change-adoption"]
tags: ["outlook","copilot-chat","m365-copilot","app-management"]
sources:
  - title: "Microsoft 365 Roadmap 561491"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=561491"
    kind: "roadmap"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Apps for Microsoft 365 that work across application hosts"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    kind: "learn"
  - title: "Microsoft Copilot requirements"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "copilotPackage: block"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/package/copilotpackage-block"
    kind: "learn"
videos: []
related: ["outlook-new-copilot-entry-point-in-classic-outlook","m365-copilot-access-copilot-chat-in-your-m365-apps","outlook-agents-for-m365-copilot-available-in-copilot-chat-in-classic-outlook-for-windows","outlook-copilot-chat-available-in-shared-and-delegate-mailboxes"]
controls:
  - governs: "Whether the Copilot app (Copilot Chat in Outlook and the Microsoft Copilot app) is blocked for the whole organisation"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Integrated Apps > Available Apps > app > Block app"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    api: null
    note: "Global Admins. Governs use of the Copilot app in Outlook and the Microsoft Copilot application, not the contents of the settings page."
  - governs: "Which users can self-install and use the Copilot app in Outlook and the Microsoft Copilot app"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Integrated Apps > Available Apps > app > Users > Specific users/group in the organization can install"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365"
    api: null
    note: "Global Admins. Does not affect admin-deployed apps, per the same page."
  - governs: "Admin switch to hide or lock the Copilot settings page in classic Outlook"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such setting at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-08"
updated: "2026-12-08"
roadmapModified: "2026-09-14T23:03:47"
changes:
  - date: "2026-12-08"
    note: "New briefing: Copilot settings entry on the File menu in classic Outlook for Windows, with the Integrated Apps controls that decide who can use Copilot."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 42 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-08"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 42
  confirmed: 38
  unconfirmed: 2
  contradicted: 2
  attempts: 1
  hash: "56d6e19091de1259f7e7a3b37b16feda"
---

## What's changing

Classic Outlook for Windows now has a Copilot settings entry on the File menu, where users can view and adjust their Copilot preferences without leaving Outlook. The roadmap item states: "You will now be able to access different Copilot settings directly in classic Outlook for Windows."

The Microsoft 365 Copilot release notes (October 27, 2026 entry) describe the change: Copilot settings "are now available within the classic Outlook for Windows interface, eliminating the need to use separate portals or apps", and the update "respects existing security policies tied to Outlook client settings". Users reach it by opening classic Outlook, going to the **File** menu and choosing **Copilot settings**. Microsoft Learn does not list which individual Copilot settings the page contains or which Outlook client policies it respects.

The roadmap item is **Launched**, with a target date and preview date of July CY2026, release phases General Availability and Preview, the Desktop platform, and Worldwide (Standard Multi-Tenant) as the only cloud listed.

## Why it matters

This is a change to where users find Copilot preferences, not to what Copilot can reach. Because the release notes describe the settings as available in the classic Outlook interface, expect users to find the new File menu entry without any admin action, and expect some to change or switch off Copilot behaviour for themselves there.

For a service owner the practical effect is on support: help desk scripts and user guidance that point to separate portals or apps for Copilot preferences in classic Outlook will be out of date. Organisational decisions about who may use Copilot still sit with the existing admin controls (licence assignment and the Copilot app in Integrated Apps), not with this page.

## Risk assessment

**Data exposure**
- No change described: Microsoft describes a settings page, not new access to mail, calendar or files.

**Security & identity**
- The release notes say the update respects existing security policies tied to Outlook client settings. Microsoft has not named those policies, so confirm in a pilot that any Outlook client policy you rely on still applies when users open the page.

**Autonomy & actions**
- No change: the page lets a user adjust their own Copilot preferences; nothing acts on the user's behalf.

**Change & support**
- Users can now change Copilot preferences from File > Copilot settings in classic Outlook. Expect questions when users switch Copilot behaviour off for themselves and later report Copilot as missing; an organisation-wide block remains an admin decision in Integrated Apps (see the controls table).

## Cost and licensing

Microsoft publishes no licence, meter or charge specific to the Copilot settings page in classic Outlook at the time of writing (December 2026). The Copilot experiences it configures keep the requirements the [Microsoft Copilot requirements](https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements) page gives: "Users need a Microsoft Copilot license" for Microsoft Copilot, and "A Microsoft Copilot license isn't required for Copilot Chat."

The indirect cost is help desk and communication time to update guidance on where users change Copilot preferences.

## Scope

- **Users**: users of classic Outlook for Windows. Microsoft has not stated whether the page appears for users with Copilot Chat only, a Microsoft Copilot licence, or both.
- **Platform**: Desktop (classic Outlook for Windows), per the roadmap record.
- **Clouds**: Worldwide (Standard Multi-Tenant) is the only cloud listed on the roadmap item.
- **Mailbox**: the Microsoft Copilot requirements page states that an Exchange Online mailbox is required for experiences that use email, calendar, meeting or other mailbox data.
- **Admin roles**: blocking or scoping the Copilot app in Integrated Apps is documented as available to Global Admins.

## Governance guidance

### Before rollout
- Confirm whether the Copilot app is blocked or scoped to specific users in Microsoft 365 admin center > Settings > Integrated Apps, since that, not the new page, decides who can use Copilot in Outlook.
- Update help desk scripts for classic Outlook to point users to File > Copilot settings for their own Copilot preferences.
- Test in a pilot which Outlook client policies the new page respects, as Microsoft has not listed them.

### At rollout
- Tell classic Outlook users where the Copilot settings entry is and that changes there apply to their own Copilot experience in Outlook.
- Check that users outside any Integrated Apps scope for the Copilot app still cannot use Copilot after opening the new page.

### After rollout
- Track help desk tickets about Copilot missing in classic Outlook and check whether users switched it off from the new page.
- Watch the Microsoft 365 Copilot release notes and Message center for the list of settings the page exposes and any admin policy for it.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Copilot app (Copilot Chat in Outlook and the Microsoft Copilot app) is blocked for the whole organisation</strong><br><small>Tenant</small><br><small class="controls__note">Global Admins. Governs use of the Copilot app in Outlook and the Microsoft Copilot application, not the contents of the settings page.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Integrated Apps › Available Apps › app › Block app <a href="https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users can self-install and use the Copilot app in Outlook and the Microsoft Copilot app</strong><br><small>User</small><br><small class="controls__note">Global Admins. Does not affect admin-deployed apps, per the same page.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Integrated Apps › Available Apps › app › Users › Specific users/group in the organization can install <a href="https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Admin switch to hide or lock the Copilot settings page in classic Outlook</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no admin setting or policy that hides or locks the Copilot settings page in classic Outlook at the time of writing (December 2026); the release notes say only that it respects existing security policies tied to Outlook client settings. The Integrated Apps controls govern the Copilot app, which the admin centre page says applies to both Microsoft Copilot and the Copilot Chat apps; they decide who can use Copilot, not what the settings page shows. The Integrated Apps controls are documented as available to Global Admins. Microsoft Graph documents a beta copilotPackage block operation for Copilot packages, which requires a Microsoft Agent 365 licence; Learn does not say whether the Copilot app is such a package.

## Open questions

- Which Copilot settings does the classic Outlook page contain, and does any of them change organisational rather than personal behaviour? Watch the Microsoft 365 Copilot release notes.
- Which "existing security policies tied to Outlook client settings" does the page respect, and can an administrator pre-set or lock its values?
- Does the page appear for users who have Copilot Chat only, or only for users with a Microsoft Copilot licence?
- Will Microsoft publish a Cloud Policy or Group Policy setting to hide the page? Watch Message center.

<!-- rationale
risk: Low. The change adds a place for users to view and adjust Copilot preferences inside Outlook; Microsoft says it respects existing security policies tied to Outlook client settings and describes no new data access.
cost: Low. Microsoft publishes no licence or meter for the settings page itself; the only cost the sources show is help desk and communication time. Copilot experiences keep their existing licence requirements.
impact: Medium. Users of classic Outlook for Windows who use Copilot see a new Copilot settings entry on the File menu; Microsoft has not said which users see it.
-->

<!-- verifier-findings (2026-12-08, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] front matter: defaultState; summary; Why it matters / default: The settings page arrives on by default without any admin action. | Found: Searched: "Copilot settings" "classic Outlook" "automatically"; "Copilot settings" "classic Outlook" "no admin action". Read roadmap, release notes and Configure Microsoft Copilot settings; availability is stated, but automatic rollout without admin action is not. | Fix: Set defaultState to "unknown". Remove "No admin action is required" from the summary. Replace the automatic-arrival premise in Why it matters with "Microsoft documents the page as available, but has not stated what happens on arrival if administrators do nothing."
- [contradicted, blocker] Why it matters; Risk assessment: Change & support; Governance guidance: After rollout / behaviour: Users can switch Copilot behaviour off for themselves from the new classic Outlook settings page. | Found: There is currently no estimated date for when turning Copilot on or off will be available in classic Outlook on Windows. | Fix: Remove the predictions and troubleshooting instructions that assume users can turn Copilot off through this page. Say only "Users can view and adjust Copilot preferences from File > Copilot settings." The release notes do not identify a disable control; the support page explicitly leaves classic Outlook's on/off control undated. | Source: https://support.microsoft.com/en-us/office/turn-off-copilot-in-microsoft-365-apps-bc7e530b-152d-4123-8e78-edc06f8b85f1
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Nothing on the page acts on the user's behalf. | Found: Searched: classic Outlook "Copilot settings" disable policy settings File license; "classic Outlook" "Copilot settings" licensing meter policies. Read release notes and Configure Microsoft Copilot settings; neither establishes this absolute behaviour claim. | Fix: Replace "No change: the page lets a user adjust their own Copilot preferences; nothing acts on the user's behalf" with "The release notes describe viewing and adjusting preferences; they do not describe new autonomous actions."
- [contradicted, blocker] Why it matters; Governance guidance: Before rollout and At rollout; Governance controls prose / applicability: Integrated Apps user availability scoping decides who can use Copilot in Outlook, so all users outside its scope remain unable to use Copilot. | Found: The availability setting of an app doesn't impact any admin deployed apps. The availability setting only allows you to control which end users can install and use these apps on their own. Any previous admin deployments made are still be honored. | Fix: Replace the broad scoping statements with "Integrated Apps availability controls self-installation and use of the Copilot app, but does not override admin deployments." Replace the At rollout check with "Check that users outside the Copilot app's availability scope cannot self-install it; existing admin deployments remain honoured." Keep tenant-wide blocking distinct from user availability. | Source: https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365
-->
