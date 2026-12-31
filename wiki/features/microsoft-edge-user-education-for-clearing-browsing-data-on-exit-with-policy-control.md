---
title: "Microsoft Edge: warnings and notices for users when clear browsing data on exit is required, with a policy to turn them off"
slug: "microsoft-edge-user-education-for-clearing-browsing-data-on-exit-with-policy-control"
roadmapId: 583416
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "Microsoft plans exit warnings, a password-bubble notice and a Passwords page banner in Edge where an organisation requires clearing browsing data on exit. Admins of such tenants should brief users and decide on the new policy."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "January CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "on"
action: "prepare"
licensing:
  model: "unknown"
  notes: "Not yet published. The roadmap item names no licence, and the Microsoft Edge for Business page names no licence for Edge policies."
audiences: ["m365-admin","change-adoption","service-owner"]
tags: ["microsoft-edge","password-manager","group-policy","user-experience"]
sources:
  - title: "Microsoft 365 Roadmap item 583416"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=583416"
    kind: "roadmap"
  - title: "ClearBrowsingDataOnExitEducationEnabled"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/clearbrowsingdataonexiteducationenabled"
    kind: "learn"
  - title: "ClearBrowsingDataOnExit"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/clearbrowsingdataonexit"
    kind: "learn"
  - title: "PasswordDeleteOnBrowserCloseEnabled"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/passworddeleteonbrowsercloseenabled"
    kind: "learn"
  - title: "Microsoft Edge - Policies"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies"
    kind: "learn"
  - title: "Microsoft Edge for Business"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-for-business"
    kind: "learn"
videos: []
related: ["group-policy"]
controls:
  - governs: "Whether Edge shows the clear-on-exit warning, password bubble notice and Passwords page banner"
    scope: "other"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Show user education about clearing browsing data when Microsoft Edge closes"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/clearbrowsingdataonexiteducationenabled"
    api:
      kind: "other"
      call: "Registry value ClearBrowsingDataOnExitEducationEnabled (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/clearbrowsingdataonexiteducationenabled"
    note: "Enabled or unconfigured shows messages when ClearBrowsingDataOnExit requires deletion; Disabled suppresses them."
  - governs: "Whether all browsing data is deleted each time Edge closes"
    scope: "other"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Clear browsing data when Microsoft Edge closes"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/clearbrowsingdataonexit"
    api:
      kind: "other"
      call: "Registry value ClearBrowsingDataOnExit (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/clearbrowsingdataonexit"
    note: "Existing policy that triggers the messages. Per profile; requires a browser restart. macOS preference key: ClearBrowsingDataOnExit."
  - governs: "Whether saved passwords are exempt from deletion on exit"
    scope: "other"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Password manager and protection > Prevent passwords from being deleted if any Edge settings is enabled to delete browsing data when Microsoft Edge closes"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/passworddeleteonbrowsercloseenabled"
    api:
      kind: "other"
      call: "Registry value PasswordDeleteOnBrowserCloseEnabled (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/passworddeleteonbrowsercloseenabled"
    note: "Only effective when ClearBrowsingDataOnExit is enabled. Keeping passwords through PasswordDeleteOnBrowserCloseEnabled also suppresses the password-bubble notice and Passwords page banner."
confidence: "medium"
created: "2026-12-23"
updated: "2026-12-31"
roadmapModified: "2026-12-23T00:15:15"
changes:
  - date: "2026-12-23"
    note: "New briefing: planned clear-on-exit user messages in Edge, the ClearBrowsingDataOnExitEducationEnabled policy named on the roadmap, and the existing policies that decide what is deleted."
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 40 statements confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 43 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 10 of 49 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-31"
    note: "Corrected: ClearBrowsingDataOnExitEducationEnabled is now documented (Edge 161, Windows and macOS, on unless disabled), with its Group Policy path and registry value; answered open questions removed."
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 51 statements confirmed"
version: 2
verification:
  status: "verified"
  date: "2026-12-31"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 51
  confirmed: 51
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "6bfec65045fa49e791420809a598b863"
---

## What's changing

Microsoft plans to tell users when their organisation makes Microsoft Edge clear browsing data on exit. The roadmap item states that Edge shows a warning when the browser closes, a notice in the password save and update bubble, and a banner on the Passwords settings page when an organisation requires clear browsing data on exit.

Administrators can turn these messages on or off with a new policy, ClearBrowsingDataOnExitEducationEnabled. The roadmap item states that this policy does not change what the existing ClearBrowsingDataOnExit policy deletes. Microsoft Learn documents ClearBrowsingDataOnExitEducationEnabled for Edge 161 and later; the roadmap still lists In development with a January CY2027 target. When ClearBrowsingDataOnExit requires deletion, messages are shown if ClearBrowsingDataOnExitEducationEnabled is enabled or unconfigured; disabling it suppresses them.

The messages explain an existing policy. The [ClearBrowsingDataOnExit](https://learn.microsoft.com/deployedge/microsoft-edge-policies/clearbrowsingdataonexit) policy page states that if it is enabled, all browsing data is deleted each time Microsoft Edge closes, and that browsing data includes information entered in forms, passwords and the websites visited. A separate policy, PasswordDeleteOnBrowserCloseEnabled, exempts passwords saved with Edge Password Manager from that deletion.

The roadmap item is **In development**, targeted for **January CY2027**, with release phase General Availability, for the Worldwide (Standard Multi-Tenant) cloud on the Web platform.

## Why it matters

In a tenant that enforces ClearBrowsingDataOnExit without exempting passwords, users lose the passwords they save each time Edge closes, which tends to surface as sign-in complaints at the service desk. The planned notices put that consequence in front of users at the moment they save a password and when they close the browser. Expect fewer surprised users, and possibly more requests to keep passwords, which is a decision for the administrator through PasswordDeleteOnBrowserCloseEnabled.

When ClearBrowsingDataOnExit requires deletion, messages are shown if ClearBrowsingDataOnExitEducationEnabled is enabled or unconfigured; disabling it suppresses them. Brief the service desk accordingly. Tenants that do not enforce clear browsing data on exit are not described as affected.

## Risk assessment

**Data exposure**
- No change: the roadmap item describes messages only, and states that the new policy does not change what ClearBrowsingDataOnExit deletes.

**Security & identity**
- Saved passwords remain subject to deletion on exit unless PasswordDeleteOnBrowserCloseEnabled is enabled; the notices make that visible to users but do not change it. Exempting passwords means saved passwords are no longer deleted when Edge closes, so weigh that against the reason the organisation clears data on exit.

**Autonomy & actions**
- No change: the feature takes no action on its own beyond showing messages.

**Change & support**
- Eligible users see messages when ClearBrowsingDataOnExit requires deletion and the education policy is enabled or unconfigured. Kiosk mode shows none; ephemeral profiles do not show the exit warning, which users can also dismiss with Don't show again. Password notices appear only when saved passwords are deleted. Without a briefing, some will read the warning as a fault or ask the service desk why their passwords disappear. The new policy is described as the way to turn the messages off.

## Cost and licensing

Licensing is not yet published. The roadmap item names no licence, and the [Microsoft Edge for Business](https://learn.microsoft.com/deployedge/microsoft-edge-for-business) page names none for Edge policies. No meter is documented for this feature at the time of writing (December 2026).

The costs the sources show are indirect: admin time to decide on and deploy the new policy, and time to brief users and the service desk in tenants that enforce ClearBrowsingDataOnExit.

## Scope

- **Who sees it:** users of Microsoft Edge in organisations that require clear browsing data on exit, according to the roadmap item.
- **Existing policy:** ClearBrowsingDataOnExit is supported on Windows from version 78 and macOS from version 78, and not on Android or iOS, per its policy page. It applies per profile and requires a browser restart to take effect.
- **New policy:** The new policy supports Windows and macOS from Edge 161; Android and iOS are not supported. When ClearBrowsingDataOnExit requires deletion, messages are shown if ClearBrowsingDataOnExitEducationEnabled is enabled or unconfigured; disabling it suppresses them.
- **Clouds and platform:** the roadmap item lists Worldwide (Standard Multi-Tenant) and Web.
- **Rollout:** targeted for January CY2027; status In development.

## Governance guidance

### Before rollout
- Check whether ClearBrowsingDataOnExit is enabled in your Group Policy objects or registry settings for Edge, to learn whether your users will see the messages.
- Check whether PasswordDeleteOnBrowserCloseEnabled is set alongside it, so you know whether users' saved passwords are being deleted on exit today.
- Brief the service desk on the planned exit warning, password bubble notice and Passwords page banner.

### At rollout
- Read the documented default and supported versions before deciding whether to configure ClearBrowsingDataOnExitEducationEnabled.
- Decide whether to leave the messages on for users or turn them off with the new policy, and record the decision.

### After rollout
- Review service desk tickets about lost passwords and the exit warning in the weeks after the Edge version reaches users.
- Reconsider PasswordDeleteOnBrowserCloseEnabled if users repeatedly ask to keep saved passwords.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Edge shows the clear-on-exit warning, password bubble notice and Passwords page banner</strong><br><small class="controls__note">Enabled or unconfigured shows messages when ClearBrowsingDataOnExit requires deletion; Disabled suppresses them.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Show user education about clearing browsing data when Microsoft Edge closes <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/clearbrowsingdataonexiteducationenabled" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value ClearBrowsingDataOnExitEducationEnabled (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/clearbrowsingdataonexiteducationenabled" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether all browsing data is deleted each time Edge closes</strong><br><small class="controls__note">Existing policy that triggers the messages. Per profile; requires a browser restart. macOS preference key: ClearBrowsingDataOnExit.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Clear browsing data when Microsoft Edge closes <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/clearbrowsingdataonexit" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value ClearBrowsingDataOnExit (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/clearbrowsingdataonexit" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether saved passwords are exempt from deletion on exit</strong><br><small class="controls__note">Only effective when ClearBrowsingDataOnExit is enabled. Keeping passwords through PasswordDeleteOnBrowserCloseEnabled also suppresses the password-bubble notice and Passwords page banner.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Password manager and protection › Prevent passwords from being deleted if any Edge settings is enabled to delete browsing data when Microsoft Edge closes <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/passworddeleteonbrowsercloseenabled" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value PasswordDeleteOnBrowserCloseEnabled (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/passworddeleteonbrowsercloseenabled" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents ClearBrowsingDataOnExitEducationEnabled for Edge 161 and later; the roadmap still lists In development with a January CY2027 target. The two existing policies govern what is deleted. Keeping passwords through PasswordDeleteOnBrowserCloseEnabled also suppresses the password-bubble notice and Passwords page banner. PasswordDeleteOnBrowserCloseEnabled is only effective when ClearBrowsingDataOnExit is enabled, per its policy page. The ClearBrowsingDataOnExit page also says that if it is enabled, it takes precedence over DefaultCookiesSetting, and that SaveCookiesOnExit excludes cookies from deletion.

## Open questions

- Which of your Edge update channels reaches version 161 first, and when? Watch the Edge Stable release notes.

<!-- rationale
risk: Low. The roadmap item describes user messages only, and states that the new policy does not change what ClearBrowsingDataOnExit deletes.
cost: Low. The only cost the sources show is admin time to set the new policy and brief users; Microsoft has not published licensing for it.
impact: Medium. Eligible users see messages when ClearBrowsingDataOnExit requires deletion and the education policy is enabled or unconfigured. Kiosk mode shows none; ephemeral profiles do not show the exit warning, which users can also dismiss with Don't show again. Password notices appear only when saved passwords are deleted.
-->
