---
title: "Microsoft Edge: redesigned site permission prompts, Page Info dialog and Settings pages in version 156"
slug: "microsoft-edge-v-156-improvements-to-site-permissions-user-interfaces"
roadmapId: 552598
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "Edge 156 changes how users see and change site permissions in the address bar, the Page Info dialog and Settings. It reaches all Edge users with the update; admins have no switch for the design, so plan user communication and check permission policies."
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
    note: "Sites not listed use DefaultNotificationsSetting if set, or the user's own configuration."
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
updated: "2026-12-07"
roadmapModified: "2026-10-30T22:08:34"
changes:
  - date: "2026-12-07"
    note: "New briefing: redesigned site permission prompts, Page Info dialog and Settings pages in Edge version 156, with the content settings policies that decide what users can grant."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 64 statements contradicted, 5 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-07"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 64
  confirmed: 58
  unconfirmed: 5
  contradicted: 1
  attempts: 1
  hash: "0cde3c1ece51189e8b9509b1e7fd0c36"
---

## What's changing

Microsoft Edge has redesigned how site permissions look and work, so that a permission looks the same whether a user meets it on the website that asks for it or finds it later in Settings. On a website that requests a permission, the address bar (which Microsoft calls the Omnibox) and the Page Info dialog change, and Microsoft says permissions are easier to see and modify in Settings. The Page Info dialog is the list that opens when a user selects the lock icon in the address bar; Microsoft notes that users rarely visit the site permissions Settings page directly and make most permission choices there and in the prompts at the right edge of the address bar.

Microsoft's release notes for version 156.0.4314.42 (Stable, October 22, 2026) list the change as a feature update and state that permissions "now look and work consistently" on websites and in Settings. No policy to keep the previous design is listed in that release's policy updates. Microsoft Learn describes the change only in these release-note sentences; it does not show the new screens or list which permissions they cover.

The redesign has appeared before: the version 146 release notes (Beta, February 19, 2026; Stable, March 13, 2026) described the same improvements and marked them as a controlled feature rollout, so some users may already have seen the new design. The roadmap item lists the change as Launched, General Availability, with a target of October CY2026, for the Worldwide (Standard Multi-Tenant) cloud on the Web platform.

## Why it matters

Permission prompts are where users decide whether a site can use their location, send notifications or reach other device features. Changing the look of those prompts and of the Page Info dialog means user guides, screenshots and helpdesk scripts that show the old design go out of date, and users who are used to the old prompt may grant or deny something they did not intend. The change arrives with the browser update, with no admin action needed.

The design itself has no admin switch, but what users are allowed to grant does: Edge's content settings policies set the default for each permission and block or allow it for named sites. The version 156 policy updates deprecate no content settings policy. Where those policies are left unset, the policy pages say the user can change the setting, so each choice stays with the user in the new screens. This is a good moment to decide which permissions should not be the user's choice.

## Risk assessment

**Data exposure**
- No new data access: the change is to how permission prompts and settings are shown. What a site can reach still depends on the user's choice or the content settings policy for that permission.

**Security & identity**
- A changed prompt is a moment when users may approve a request by habit. Where the organisation does not want users to decide, set the permission's default policy, for example **Default geolocation setting** or **Default notification setting**, so the prompt is not the deciding control.

**Autonomy & actions**
- No change: the feature takes no action on its own; every permission is still granted or set by a user or a policy.

**Change & support**
- Training material and helpdesk scripts that show the old Omnibox prompts or Page Info dialog will no longer match what users see. Microsoft has not documented how the new screens display a permission that a policy has set, so support staff cannot yet tell users what a locked permission looks like.

## Cost and licensing

Licensing for this change is not yet published: Microsoft's Edge release notes and the Microsoft Edge for Business page name no licence or charge for the browser or for this redesign. No meter is documented for it.

The cost the sources point to is indirect: time to update user guides and helpdesk scripts, and, if you choose to, time to configure content settings policies through Group Policy.

## Scope

- **Users:** everyone who runs Microsoft Edge version 156 or later. The version 146 release notes described an earlier controlled feature rollout of the same improvements.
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
- Watch helpdesk tickets for notifications, location or other permissions granted or blocked by mistake, and add sites to block lists such as **Block notifications on specific sites** where needed.
- Review the Edge release notes for each new version for changes to permission policies or the new screens.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether to keep the previous site permission prompts and Page Info design</strong><br><small>Tenant</small><br><small class="controls__note">The version 156 Stable release notes list no new policy for this change.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether websites can display notifications by default</strong><br><small>User</small><br><small class="controls__note">Allow (1), block (2) or ask (3). If not configured, notifications are allowed by default and the user can change the setting. Does not apply to Microsoft account profiles.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Content settings › Default notification setting <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/defaultnotificationssetting" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value DefaultNotificationsSetting (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/defaultnotificationssetting" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Sites that are not allowed to display notifications</strong><br><small>Site</small><br><small class="controls__note">Sites not listed use DefaultNotificationsSetting if set, or the user's own configuration.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Content settings › Block notifications on specific sites <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/notificationsblockedforurls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry key SOFTWARE\Policies\Microsoft\Edge\NotificationsBlockedForUrls, values 1, 2, 3, ... (List of REG_SZ)</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/notificationsblockedforurls" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether websites can track users' physical location by default</strong><br><small>User</small><br><small class="controls__note">Allow (1), block (2) or ask (3). If not configured, AskGeolocation is used and the user can change it.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Content settings › Default geolocation setting <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/defaultgeolocationsetting" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value DefaultGeolocationSetting (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/defaultgeolocationsetting" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

These are existing policies that set what users may grant; none of them turns the redesign on or off. Microsoft documents no policy to keep the previous permission design at the time of writing (December 2026). Each policy can be set as mandatory only, not as a recommendation, and is applied per profile. **Default notification setting** does not apply to a profile signed in with a Microsoft account, while **Default geolocation setting** does. **Block notifications on specific sites** falls back to the default policy, or to the user's own choice, for sites not on its list. Other permissions have their own policies in the Content settings section of the Microsoft Edge policy reference. How the redesigned screens show a permission that a policy has set is not yet documented.

## Open questions

- How do the new Omnibox prompt and Page Info dialog show a permission that a content settings policy has set, and can a user tell it is managed? Watch the Edge release notes and the per-site configuration page.
- Which permissions are covered by the redesigned screens, and has the layout of the site permissions page in Settings moved any permission to a new place?
- Will Microsoft add a policy to delay or keep the previous permission design, as it has for some other Edge changes? Watch the policy updates section of the release notes.
- Did the controlled feature rollout that began in version 146 reach all users before version 156, or do some users see the change for the first time now?

<!-- rationale
risk: Low. This is a redesign of where users see and change site permissions; the existing content settings policies that set those permissions still apply, and version 156 deprecates none of them.
cost: Low. The only cost the sources show is admin and helpdesk time to update guidance; Microsoft publishes no licence or charge for this change.
impact: High. Every Edge user on version 156 who visits a site that asks for a permission sees the changed address bar (Omnibox) and Page Info dialog.
-->

<!-- verifier-findings (2026-12-07, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] What's changing: version 146 paragraph / behaviour: The February 19, 2026, version 146 Beta notes also marked the permission redesign as a controlled feature rollout. | Found: Searched: version 146.0.3856.13 permissions controlled rollout. Read the Beta release's feature bullets: rollout notes accompany neighbouring features, not the site-permissions bullet; the Stable archive does mark this feature. | Fix: Replace the sentence with: 'The version 146 release notes described the same improvements (Beta, February 19, 2026; Stable, March 13, 2026). The Stable notes marked them as a controlled feature rollout, so some users may already have seen the new design.'
- [unsupported, blocker] summary; Scope: Users; rationale: impact / availability: Every person running Edge version 156 or later receives the redesigned permission interfaces. | Found: Searched: Microsoft Edge site permission user interfaces redesign all users; Edge 156 permissions covered screens documentation. Read Stable and Beta 156 notes and Stable 146 notes: none guarantees every user on every later Edge version receives it. | Fix: Replace the summary's 'It reaches all Edge users with the update' with 'The Stable version 156 release notes list the redesign as a feature update'. Replace Scope: Users with 'The redesign is listed in the Stable version 156 release notes; Microsoft does not give a more detailed user scope.' Replace the impact rationale with 'High. The roadmap describes changes to the permission interfaces users encounter on websites and in Settings.'
- [unsupported, blocker] Why it matters: content settings policies / applicability: Edge's content settings policies set the default for each permission. | Found: Searched: Microsoft Edge site permissions policy redesign disable. Read per-site configuration, Edge Content settings index and the three policy references; Microsoft describes most per-site permissions and many Default policies, not a default policy for each permission. | Fix: Replace 'Edge's content settings policies set the default for each permission and block or allow it for named sites' with 'Microsoft documents many Default policies that control the default behaviour for a given setting, and ForUrls policies that allow or block behaviour based on a site's URL.' Cite https://learn.microsoft.com/deployedge/per-site-configuration-by-policy.
- [unsupported, major] Risk assessment: Data exposure / behaviour: The redesign introduces no new data access. | Found: Searched: Microsoft Edge site permission user interfaces redesign no new data access automatic permissions all users. Read Stable/Beta 156 descriptions and per-site configuration; they describe interface changes but do not state that there is no new data access. | Fix: Replace 'No new data access: the change is to how permission prompts and settings are shown' with 'Microsoft describes this change as improvements to the permission interfaces on websites and in Settings.'
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The feature takes no action on its own. | Found: Searched: Microsoft Edge site permission user interfaces redesign no new data access automatic permissions all users. Read Stable/Beta 156 descriptions and per-site configuration; no passage states this feature's autonomy or lack of automatic actions. | Fix: Replace 'No change: the feature takes no action on its own' with 'Microsoft describes changes to the permission user interfaces, not a new autonomous capability.'
- [contradicted, blocker] Risk assessment: Autonomy & actions / behaviour: Every permission is still granted or set by a user or a policy. | Found: When a notification leads users to a site that Microsoft Defender SmartScreen blocks as a scam, phishing, or malware page, Edge automatically stops that source from sending further notifications. | Fix: Remove 'every permission is still granted or set by a user or a policy'. The version 158 Stable notes document Edge automatically stopping notifications; do not generalise the redesign description into an assertion about every permission. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-relnote-stable-channel
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters: other device features; Governance controls: other permissions / behaviour: Other device permissions have their own controls in the Content settings section of the Edge policy reference. | Found: Content settings DefaultWebBluetoothGuardSetting | Control use of the Web Bluetooth API DefaultWebHidGuardSetting | Control use of the WebHID API DefaultWebUsbGuardSetting | Control use of the WebUSB API | Fix: Add 'Microsoft Edge - Policies' at https://learn.microsoft.com/deployedge/microsoft-edge-policies to sources; this reference supports the statements about other Content settings policies. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-policies
-->
