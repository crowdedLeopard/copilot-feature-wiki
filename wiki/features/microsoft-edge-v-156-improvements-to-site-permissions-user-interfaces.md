---
title: "Microsoft Edge: redesigned site permission prompts, Page Info dialog and Settings pages in version 156"
slug: "microsoft-edge-v-156-improvements-to-site-permissions-user-interfaces"
roadmapId: 552598
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "Edge 156 changes how users see and change site permissions in the address bar, Page Info dialog and Settings, listed as a feature update in the Stable 156 notes. Admins have no switch for the design: plan user communication and check permission policies."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "October CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "high"
defaultState: "on"
action: "prepare"
licensing:
  model: "unknown"
  notes: "Not yet published. Microsoft's Edge release notes and the Microsoft Edge for Business page name no licence or charge for the browser or for this change."
audiences: ["m365-admin","change-adoption","security"]
tags: ["microsoft-edge","group-policy","notifications","privacy","user-experience","policy"]
sources:
  - title: "Microsoft 365 Roadmap 552598"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=552598"
    kind: "roadmap"
  - title: "Microsoft Edge release notes for Stable and Extended Stable Channels"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-stable-channel"
    kind: "learn"
  - title: "Release notes for Microsoft Edge Beta Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-beta-channel"
    kind: "learn"
  - title: "Archived release notes for Microsoft Edge Stable Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-archive-stable-channel"
    kind: "learn"
  - title: "Per-site configuration by policy"
    url: "https://learn.microsoft.com/deployedge/per-site-configuration-by-policy"
    kind: "learn"
  - title: "Microsoft Edge for Business"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-for-business"
    kind: "learn"
  - title: "Microsoft Edge - Policies"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies"
    kind: "learn"
  - title: "Whether websites can display notifications by default (Group Policy (Administrative Templates))"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/defaultnotificationssetting"
    kind: "learn"
  - title: "Sites that are not allowed to display notifications (Group Policy (Administrative Templates))"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/notificationsblockedforurls"
    kind: "learn"
  - title: "Whether websites can track users' physical location by default (Group Policy (Administrative Templates))"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/defaultgeolocationsetting"
    kind: "learn"
videos: []
related: ["microsoft-edge-notifications-unsubscribe-user-action","microsoft-edge-qualified-website-identity-information","microsoft-edge-v-158-automatically-unsubscribe-users-from-notifications-sent-by-scam-and-m","group-policy"]
controls:
  - governs: "Whether to keep the previous site permission prompts and Page Info design"
    scope: "tenant"
    ui: null
    api: null
    note: "The version 156 Stable release notes list no new policy for this change."
  - governs: "Whether websites can display notifications by default"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Content settings > Default notification setting"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/defaultnotificationssetting"
    api:
      kind: "other"
      call: "Registry value DefaultNotificationsSetting (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/defaultnotificationssetting"
    note: "Allow (1), block (2) or ask (3). If not configured, notifications are allowed by default and the user can change the setting. Does not apply to Microsoft account profiles."
  - governs: "Sites that are not allowed to display notifications"
    scope: "site"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Content settings > Block notifications on specific sites"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/notificationsblockedforurls"
    api:
      kind: "other"
      call: "Registry key SOFTWARE\\Policies\\Microsoft\\Edge\\NotificationsBlockedForUrls, values 1, 2, 3, ... (List of REG_SZ)"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/notificationsblockedforurls"
    note: "Sites not listed use DefaultNotificationsSetting if set, or the user's own configuration. Does not apply to a profile signed in with a Microsoft account."
  - governs: "Whether websites can track users' physical location by default"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Content settings > Default geolocation setting"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/defaultgeolocationsetting"
    api:
      kind: "other"
      call: "Registry value DefaultGeolocationSetting (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/defaultgeolocationsetting"
    note: "Allow (1), block (2) or ask (3). If not configured, AskGeolocation is used and the user can change it."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-08"
roadmapModified: "2026-10-30T22:08:34"
changes:
  - date: "2026-12-07"
    note: "New briefing: redesigned site permission prompts, Page Info dialog and Settings pages in Edge version 156, with the content settings policies that decide what users can grant."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 64 statements contradicted, 5 unconfirmed; taken offline until corrected"
  - date: "2026-12-07"
    note: "Corrected: version 146 rollout note now attributed to the Stable notes only; user scope, impact rationale and the content settings policy description narrowed to what Microsoft states; removed unsupported data-access and autonomy statements."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 67 statements confirmed"
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 66 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-08"
    note: "Corrected: Block notifications on specific sites is now shown, in its control note, the controls notes and the after-rollout step, as not applying to profiles signed in with a Microsoft account."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 73 statements confirmed"
  - date: "2026-12-09"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 73 statements confirmed"
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 70 statements confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 72 statements confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 66 statements confirmed"
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 67 statements confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 68 statements confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 78 statements confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 69 statements confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 70 statements confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 77 statements confirmed"
version: 3
verification:
  status: "verified"
  date: "2026-12-31"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 77
  confirmed: 77
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "763de8588a426abec52efc60847f0383"
---

## What's changing

Microsoft Edge has redesigned how site permissions look and work, so that a permission looks the same whether a user meets it on the website that asks for it or finds it later in Settings. On a website that requests a permission, the address bar (which Microsoft calls the Omnibox) and the Page Info dialog change, and Microsoft says permissions are easier to see and modify in Settings. The Page Info dialog is the list that opens when a user selects the lock icon in the address bar; Microsoft notes that users rarely visit the site permissions Settings page directly and make most permission choices there and in the prompts at the right edge of the address bar.

Microsoft's release notes for version 156.0.4314.42 (Stable, October 22, 2026) list the change as a feature update and state that permissions "now look and work consistently" on websites and in Settings. No policy to keep the previous design is listed in that release's policy updates. Microsoft Learn describes the change only in these release-note sentences; it does not show the new screens or list which permissions they cover.

The version 146 release notes described the same improvements (Beta, February 19, 2026; Stable, March 13, 2026). The Stable notes marked them as a controlled feature rollout, so some users may already have seen the new design. The roadmap item lists the change as Launched, General Availability, with a target of October CY2026, for the Worldwide (Standard Multi-Tenant) cloud on the Web platform.

## Why it matters

Permission prompts are where users decide whether a site can use their location, send notifications or reach other device features. Changing the look of those prompts and of the Page Info dialog means user guides, screenshots and helpdesk scripts that show the old design go out of date, and users who are used to the old prompt may grant or deny something they did not intend. The change arrives with the browser update, with no admin action needed.

The design itself has no admin switch, but what users are allowed to grant does: [Microsoft documents](https://learn.microsoft.com/deployedge/per-site-configuration-by-policy) many Default policies that control the default behaviour for a given setting, and ForUrls policies that allow or block behaviour based on a site's URL. The version 156 policy updates deprecate no content settings policy. Where those policies are left unset, the policy pages say the user can change the setting, so each choice stays with the user in the new screens. This is a good moment to decide which permissions should not be the user's choice.

## Risk assessment

**Data exposure**
- Microsoft describes this change as improvements to the permission interfaces on websites and in Settings. What a site can reach still depends on the user's choice or the content settings policy for that permission.

**Security & identity**
- A changed prompt is a moment when users may approve a request by habit. Where the organisation does not want users to decide, set the permission's default policy, for example **Default geolocation setting** or **Default notification setting**, so the prompt is not the deciding control.

**Autonomy & actions**
- Microsoft describes changes to the permission user interfaces, not a new autonomous capability.

**Change & support**
- Training material and helpdesk scripts that show the old Omnibox prompts or Page Info dialog will no longer match what users see. Microsoft has not documented how the new screens display a permission that a policy has set, so support staff cannot yet tell users what a locked permission looks like.

## Cost and licensing

Licensing for this change is not yet published: Microsoft's Edge release notes and the Microsoft Edge for Business page name no licence or charge for the browser or for this redesign. No meter is documented for it.

The cost the sources point to is indirect: time to update user guides and helpdesk scripts, and, if you choose to, time to configure content settings policies through Group Policy.

## Scope

- **Users:** The redesign is listed in the Stable version 156 release notes; Microsoft does not give a more detailed user scope.
- **Release:** Stable channel version 156.0.4314.42, October 22, 2026; Beta channel version 156.0.4314.8, October 6, 2026.
- **Roadmap:** Launched, General Availability, target October CY2026; cloud Worldwide (Standard Multi-Tenant); platform Web.
- **Configuration:** there is no setting for the design. The content settings policies in the controls table are set through Group Policy in the Microsoft Edge administrative templates (MSEdge.admx) or as registry values.
- **Out of scope:** Microsoft has not said which individual permissions appear in the new screens.

## Governance guidance

### Before rollout
- Take stock of which content settings policies your Edge baseline sets, such as **Default notification setting** and **Default geolocation setting**, and which permissions are left to users.
- Decide, with the security team, which permissions should be set by policy rather than left to the user's choice in the new prompts.
- Update user guides, intranet articles and helpdesk scripts that show the old permission prompts or Page Info dialog.

### At rollout
- Check on a test device running version 156 how the Omnibox prompt and Page Info dialog look for a permission your policy sets, and capture screenshots for support.
- Tell users, through your change communications, that permission prompts and the Page Info dialog look different, and where to change a site's permissions.

### After rollout
- Watch helpdesk tickets for notifications, location or other permissions granted or blocked by mistake, and add sites to block lists such as **Block notifications on specific sites** where needed; that policy does not apply to a profile signed in with a Microsoft account.
- Review the Edge release notes for each new version for changes to permission policies or the new screens.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether to keep the previous site permission prompts and Page Info design</strong><br><small>Tenant</small><br><small class="controls__note">The version 156 Stable release notes list no new policy for this change.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether websites can display notifications by default</strong><br><small>User</small><br><small class="controls__note">Allow (1), block (2) or ask (3). If not configured, notifications are allowed by default and the user can change the setting. Does not apply to Microsoft account profiles.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Content settings › Default notification setting <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/defaultnotificationssetting" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value DefaultNotificationsSetting (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/defaultnotificationssetting" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Sites that are not allowed to display notifications</strong><br><small>Site</small><br><small class="controls__note">Sites not listed use DefaultNotificationsSetting if set, or the user's own configuration. Does not apply to a profile signed in with a Microsoft account.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Content settings › Block notifications on specific sites <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/notificationsblockedforurls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry key SOFTWARE\Policies\Microsoft\Edge\NotificationsBlockedForUrls, values 1, 2, 3, ... (List of REG_SZ)</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/notificationsblockedforurls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether websites can track users' physical location by default</strong><br><small>User</small><br><small class="controls__note">Allow (1), block (2) or ask (3). If not configured, AskGeolocation is used and the user can change it.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Content settings › Default geolocation setting <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/defaultgeolocationsetting" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value DefaultGeolocationSetting (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/defaultgeolocationsetting" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

These are existing policies that set what users may grant; none of them turns the redesign on or off. Microsoft documents no policy to keep the previous permission design at the time of writing (December 2026). Each policy can be set as mandatory only, not as a recommendation, and is applied per profile. **Default notification setting** and **Block notifications on specific sites** do not apply to a profile signed in with a Microsoft account, while **Default geolocation setting** does. **Block notifications on specific sites** falls back to the default policy, or to the user's own choice, for sites not on its list. Other permissions have their own policies in the Content settings section of the Microsoft Edge policy reference. How the redesigned screens show a permission that a policy has set is not yet documented.

## Open questions

- How do the new Omnibox prompt and Page Info dialog show a permission that a content settings policy has set, and can a user tell it is managed? Watch the Edge release notes and the per-site configuration page.
- Which permissions are covered by the redesigned screens, and has the layout of the site permissions page in Settings moved any permission to a new place?
- Will Microsoft add a policy to delay or keep the previous permission design, as it has for some other Edge changes? Watch the policy updates section of the release notes.
- Did the controlled feature rollout that began in version 146 reach all users before version 156, or do some users see the change for the first time now?

<!-- rationale
risk: Low. This is a redesign of where users see and change site permissions; the existing content settings policies that set those permissions still apply, and version 156 deprecates none of them.
cost: Low. The only cost the sources show is admin and helpdesk time to update guidance; Microsoft publishes no licence or charge for this change.
impact: High. The roadmap describes changes to the permission interfaces users encounter on websites and in Settings.
-->
