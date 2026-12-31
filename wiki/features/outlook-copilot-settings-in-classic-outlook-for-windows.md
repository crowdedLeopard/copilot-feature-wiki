---
title: "Outlook: Copilot settings page in classic Outlook for Windows"
slug: "outlook-copilot-settings-in-classic-outlook-for-windows"
roadmapId: 561491
topic: "modern-work"
products: ["Outlook"]
summary: "Classic Outlook for Windows gains a Copilot settings entry on the File menu where users view and adjust their Copilot preferences. Tell help desk and users where the settings now live."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "July CY2026"
previewDate: "July CY2026"
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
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
  - date: "2026-12-08"
    note: "Corrected: default state now Not stated (action Review); removed claims that users can switch Copilot off from the page; Integrated Apps availability now described as not overriding admin deployments, distinct from blocking."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 48 statements not yet confirmed"
  - date: "2026-12-21"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 44 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 48 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 45 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 45
  confirmed: 43
  unconfirmed: 2
  contradicted: 0
  attempts: 0
  hash: "a8f0d777022e87710798a80e7c25e004"
---

## What's changing

Classic Outlook for Windows now has a Copilot settings entry on the File menu, where users can view and adjust their Copilot preferences without leaving Outlook. The roadmap item states: "You will now be able to access different Copilot settings directly in classic Outlook for Windows."

The Microsoft 365 Copilot release notes (October 27, 2026 entry) describe the change: Copilot settings "are now available within the classic Outlook for Windows interface, eliminating the need to use separate portals or apps", and the update "respects existing security policies tied to Outlook client settings". Users reach it by opening classic Outlook, going to the **File** menu and choosing **Copilot settings**. Microsoft Learn does not list which individual Copilot settings the page contains or which Outlook client policies it respects.

The roadmap item is **Launched**, with a target date and preview date of July CY2026, release phases General Availability and Preview, the Desktop platform, and Worldwide (Standard Multi-Tenant) as the only cloud listed.

## Why it matters

This is a change to where users find Copilot preferences, not to what Copilot can reach. Microsoft documents the page as available, but has not stated what happens on arrival if administrators do nothing.

For a service owner the practical effect is on support: help desk scripts and user guidance that point to separate portals or apps for Copilot preferences in classic Outlook will be out of date. Organisational decisions about the Copilot app still sit with the existing Integrated Apps controls, not with this page. Integrated Apps availability controls self-installation and use of the Copilot app, but does not override admin deployments; blocking the app is a separate control that applies to all users in the organisation.

## Risk assessment

**Data exposure**
- No change described: Microsoft describes a settings page, not new access to mail, calendar or files.

**Security & identity**
- The release notes say the update respects existing security policies tied to Outlook client settings. Microsoft has not named those policies, so confirm in a pilot that any Outlook client policy you rely on still applies when users open the page.

**Autonomy & actions**
- The release notes describe viewing and adjusting preferences; they do not describe new autonomous actions.

**Change & support**
- Users can view and adjust Copilot preferences from File > Copilot settings. An organisation-wide block of the Copilot app remains an admin decision in Integrated Apps (see the controls table).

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
- Confirm whether the Copilot app is blocked, or its availability scoped to specific users, in Microsoft 365 admin center > Settings > Integrated Apps; availability controls self-installation and use of the Copilot app, but does not override admin deployments.
- Update help desk scripts for classic Outlook to point users to File > Copilot settings for their own Copilot preferences.
- Test in a pilot which Outlook client policies the new page respects, as Microsoft has not listed them.

### At rollout
- Tell classic Outlook users where the Copilot settings entry is and that changes there apply to their own Copilot experience in Outlook.
- Check that users outside the Copilot app's availability scope cannot self-install it; existing admin deployments remain honoured.

### After rollout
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

Microsoft Learn documents no admin setting or policy that hides or locks the Copilot settings page in classic Outlook at the time of writing (December 2026); the release notes say only that it respects existing security policies tied to Outlook client settings. The Integrated Apps controls govern the Copilot app, which the admin centre page says applies to both Microsoft Copilot and the Copilot Chat apps. Integrated Apps availability controls self-installation and use of the Copilot app, but does not override admin deployments; blocking the app is a separate control that applies to all users in the organisation. Neither decides what the settings page shows. The Integrated Apps controls are documented as available to Global Admins. Microsoft Graph documents a beta copilotPackage block operation for Copilot packages, which requires a Microsoft Agent 365 licence; Learn does not say whether the Copilot app is such a package.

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

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters / opening sentence / behaviour: The settings-page change does not change what Copilot can reach. | Found: Searched: '"classic Outlook" "Copilot settings" "data access" -site:learn.microsoft.com/answers'; read release-notes, microsoft-copilot-requirements and configure-copilot-admin-center. None establishes that this change leaves data reach unchanged. | Fix: Replace the opening sentence of Why it matters with: 'Microsoft describes a change to where users find Copilot preferences; the release-notes entry does not describe new data access.'
- [unsupported, major] controls[0].note; Why it matters / second paragraph; Governance controls / table and final paragraph / behaviour: Integrated Apps blocking and availability do not decide what the classic Outlook Copilot settings page shows. | Found: Searched: '"classic Outlook" "Copilot settings" "Integrated Apps" -site:learn.microsoft.com/answers'; read Integrated Apps guide, release-notes and configure-copilot-admin-center. None states how these controls affect the settings page's contents. | Fix: Delete 'Neither decides what the settings page shows.' Remove ', not the contents of the settings page' from controls[0].note and the rendered table note. In Why it matters, replace 'not with this page' with 'as documented in the Integrated Apps guide'.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Governance guidance / Before rollout / first bullet / admin-path: Administrators can review Copilot app blocking and availability under Microsoft 365 admin center > Settings > Integrated Apps. | Found: Select Settings, then select Integrated Apps. Select the Available Apps or Blocked Apps list. Select an app to view more details about the app, applicable host products, and availability status within your organization. | Fix: In the first Before rollout bullet, replace 'Microsoft 365 admin center > Settings > Integrated Apps' with 'Microsoft 365 admin center > Settings > Integrated Apps > Available Apps or Blocked Apps > Copilot'. | Source: https://learn.microsoft.com/microsoft-365/admin/manage/teams-apps-work-on-outlook-and-m365
-->
