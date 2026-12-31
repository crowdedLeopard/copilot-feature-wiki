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
defaultState: "unknown"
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
    ui: null
    api: null
    note: "The roadmap names the policy ClearBrowsingDataOnExitEducationEnabled; it has no page in the Edge policy reference at the time of writing."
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
    note: "Only effective when ClearBrowsingDataOnExit is enabled. Does not control the messages."
confidence: "medium"
created: "2026-12-23"
updated: "2026-12-23"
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
version: 1
verification:
  status: "held"
  date: "2026-12-31"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 49
  confirmed: 38
  unconfirmed: 1
  contradicted: 10
  attempts: 1
  hash: "49ad3a963d0d7466d5659eba74a04196"
---

## What's changing

Microsoft plans to tell users when their organisation makes Microsoft Edge clear browsing data on exit. The roadmap item states that Edge shows a warning when the browser closes, a notice in the password save and update bubble, and a banner on the Passwords settings page when an organisation requires clear browsing data on exit.

Administrators can turn these messages on or off with a new policy, ClearBrowsingDataOnExitEducationEnabled. The roadmap item states that this policy does not change what the existing ClearBrowsingDataOnExit policy deletes. Microsoft Learn does not describe the new policy yet (December 2026), so what follows about the messages is the roadmap's description. The roadmap does not say whether the messages appear when the new policy is left unconfigured.

The messages explain an existing policy. The [ClearBrowsingDataOnExit](https://learn.microsoft.com/deployedge/microsoft-edge-policies/clearbrowsingdataonexit) policy page states that if it is enabled, all browsing data is deleted each time Microsoft Edge closes, and that browsing data includes information entered in forms, passwords and the websites visited. A separate policy, PasswordDeleteOnBrowserCloseEnabled, exempts passwords saved with Edge Password Manager from that deletion.

The roadmap item is **In development**, targeted for **January CY2027**, with release phase General Availability, for the Worldwide (Standard Multi-Tenant) cloud on the Web platform.

## Why it matters

In a tenant that enforces ClearBrowsingDataOnExit without exempting passwords, users lose the passwords they save each time Edge closes, which tends to surface as sign-in complaints at the service desk. The planned notices put that consequence in front of users at the moment they save a password and when they close the browser. Expect fewer surprised users, and possibly more requests to keep passwords, which is a decision for the administrator through PasswordDeleteOnBrowserCloseEnabled.

Microsoft has not stated whether the messages appear when the new policy is not configured. Plan on the basis that users in tenants with ClearBrowsingDataOnExit enabled may start seeing them once the release reaches their Edge version, and brief the service desk accordingly. Tenants that do not enforce clear browsing data on exit are not described as affected.

## Risk assessment

**Data exposure**
- No change: the roadmap item describes messages only, and states that the new policy does not change what ClearBrowsingDataOnExit deletes.

**Security & identity**
- Saved passwords remain subject to deletion on exit unless PasswordDeleteOnBrowserCloseEnabled is enabled; the notices make that visible to users but do not change it. Exempting passwords means saved passwords are no longer deleted when Edge closes, so weigh that against the reason the organisation clears data on exit.

**Autonomy & actions**
- No change: the feature takes no action on its own beyond showing messages.

**Change & support**
- Users see a new warning when closing Edge and new notices around saving passwords. Without a briefing, some will read the warning as a fault or ask the service desk why their passwords disappear. The new policy is described as the way to turn the messages off.

## Cost and licensing

Licensing is not yet published. The roadmap item names no licence, and the [Microsoft Edge for Business](https://learn.microsoft.com/deployedge/microsoft-edge-for-business) page names none for Edge policies. No meter is documented for this feature at the time of writing (December 2026).

The costs the sources show are indirect: admin time to decide on and deploy the new policy once Microsoft documents it, and time to brief users and the service desk in tenants that enforce ClearBrowsingDataOnExit.

## Scope

- **Who sees it:** users of Microsoft Edge in organisations that require clear browsing data on exit, according to the roadmap item.
- **Existing policy:** ClearBrowsingDataOnExit is supported on Windows from version 78 and macOS from version 78, and not on Android or iOS, per its policy page. It applies per profile and requires a browser restart to take effect.
- **New policy:** the Edge version that adds ClearBrowsingDataOnExitEducationEnabled, its platforms and its default are not yet published.
- **Clouds and platform:** the roadmap item lists Worldwide (Standard Multi-Tenant) and Web.
- **Rollout:** targeted for January CY2027; status In development.

## Governance guidance

### Before rollout
- Check whether ClearBrowsingDataOnExit is enabled in your Group Policy objects or registry settings for Edge, to learn whether your users will see the messages.
- Check whether PasswordDeleteOnBrowserCloseEnabled is set alongside it, so you know whether users' saved passwords are being deleted on exit today.
- Brief the service desk on the planned exit warning, password bubble notice and Passwords page banner.

### At rollout
- Look up ClearBrowsingDataOnExitEducationEnabled in the Microsoft Edge policy reference once it appears, and read its default and supported versions before deciding whether to configure it.
- Decide whether to leave the messages on for users or turn them off with the new policy, and record the decision.

### After rollout
- Review service desk tickets about lost passwords and the exit warning in the weeks after the Edge version reaches users.
- Reconsider PasswordDeleteOnBrowserCloseEnabled if users repeatedly ask to keep saved passwords.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Edge shows the clear-on-exit warning, password bubble notice and Passwords page banner</strong><br><small class="controls__note">The roadmap names the policy ClearBrowsingDataOnExitEducationEnabled; it has no page in the Edge policy reference at the time of writing.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether all browsing data is deleted each time Edge closes</strong><br><small class="controls__note">Existing policy that triggers the messages. Per profile; requires a browser restart. macOS preference key: ClearBrowsingDataOnExit.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Clear browsing data when Microsoft Edge closes <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/clearbrowsingdataonexit" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value ClearBrowsingDataOnExit (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/clearbrowsingdataonexit" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether saved passwords are exempt from deletion on exit</strong><br><small class="controls__note">Only effective when ClearBrowsingDataOnExit is enabled. Does not control the messages.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Password manager and protection › Prevent passwords from being deleted if any Edge settings is enabled to delete browsing data when Microsoft Edge closes <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/passworddeleteonbrowsercloseenabled" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value PasswordDeleteOnBrowserCloseEnabled (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/passworddeleteonbrowsercloseenabled" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The new ClearBrowsingDataOnExitEducationEnabled policy is named on the roadmap item but has no page in the Microsoft Edge policy reference at the time of writing (December 2026), so its Group Policy path and registry value are not yet documented. The two existing policies govern what is deleted, not the messages. PasswordDeleteOnBrowserCloseEnabled is only effective when ClearBrowsingDataOnExit is enabled, per its policy page. The ClearBrowsingDataOnExit page also says that if it is enabled, it takes precedence over DefaultCookiesSetting, and that SaveCookiesOnExit excludes cookies from deletion.

## Open questions

- Are the messages shown by default when ClearBrowsingDataOnExitEducationEnabled is not configured? Watch the policy's page in the Microsoft Edge policy reference.
- Which Edge version adds the policy, and does it apply on macOS as well as Windows? Watch the Edge Stable release notes.
- Do the password notices still appear when PasswordDeleteOnBrowserCloseEnabled exempts passwords from deletion?
- Does the policy apply per profile, and can it be set as recommended so users can override it?

<!-- rationale
risk: Low. The roadmap item describes user messages only, and states that the new policy does not change what ClearBrowsingDataOnExit deletes.
cost: Low. The only cost the sources show is admin time to set the new policy and brief users; Microsoft has not published licensing for it.
impact: Medium. Users in organisations that enforce clear browsing data on exit will see a warning on closing Edge and notices when saving passwords; other tenants see nothing.
-->

<!-- verifier-findings (2026-12-31, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] What's changing; controls[0].note; Governance controls; Governance guidance: At rollout / absence: Microsoft Learn has no page describing ClearBrowsingDataOnExitEducationEnabled in December 2026. | Found: The following table lists the new policies for Microsoft Edge version 161. ClearBrowsingDataOnExitEducationEnabled | Show user education about clearing browsing data when Microsoft Edge closes | Fix: Replace the statements that the page has not appeared with 'Microsoft Learn documents ClearBrowsingDataOnExitEducationEnabled for Edge 161 and later; the roadmap still lists In development with a January CY2027 target.' Add https://learn.microsoft.com/deployedge/microsoft-edge-policies/clearbrowsingdataonexiteducationenabled to sources. Replace the At rollout instruction to wait for the page with 'Read the documented default and supported versions before deciding whether to configure ClearBrowsingDataOnExitEducationEnabled.' | Source: https://learn.microsoft.com/deployedge/microsoft-edge-policies
- [contradicted, blocker] controls[0].ui; controls[0].api; Governance controls / absence: Neither a Group Policy setting nor registry automation is documented for the education policy. | Found: GP name: Show user education about clearing browsing data when Microsoft Edge closes GP path (Mandatory): Administrative Templates/Microsoft Edge Value name: ClearBrowsingDataOnExitEducationEnabled Value type: REG_DWORD | Fix: Populate the existing controls[0] row: ui.surface 'Group Policy (Administrative Templates)', ui.path 'Administrative Templates > Microsoft Edge > Show user education about clearing browsing data when Microsoft Edge closes'; api.kind 'other', api.call 'Registry value ClearBrowsingDataOnExitEducationEnabled (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge'. Set both docs URLs to https://learn.microsoft.com/deployedge/microsoft-edge-policies/clearbrowsingdataonexiteducationenabled. Replace its note with 'Enabled or unconfigured shows messages when ClearBrowsingDataOnExit requires deletion; Disabled suppresses them.' Update the rendered row and remove the prose claiming these surfaces are undocumented. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/clearbrowsingdataonexiteducationenabled
- [contradicted, blocker] front matter: defaultState; What's changing; Why it matters; Scope; Open questions / default: Microsoft has not stated whether messages appear when the education policy is unconfigured. | Found: If you enable or don't configure this policy, these messages are shown when the ClearBrowsingDataOnExit policy requires data to be deleted. | Fix: Set defaultState to 'on'. Replace the claims that Microsoft has not stated the default with 'When ClearBrowsingDataOnExit requires deletion, messages are shown if ClearBrowsingDataOnExitEducationEnabled is enabled or unconfigured; disabling it suppresses them.' Remove the first Open questions bullet, which is now answered. Cite https://learn.microsoft.com/deployedge/microsoft-edge-policies/clearbrowsingdataonexiteducationenabled. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/clearbrowsingdataonexiteducationenabled
- [contradicted, blocker] controls[2].note; Governance controls: the two existing policies govern deletion, not messages / applicability: PasswordDeleteOnBrowserCloseEnabled does not control the messages. | Found: The notice in the password bubble and on the Passwords settings page is only shown when saved passwords are deleted, so it isn't shown if you configure the PasswordDeleteOnBrowserCloseEnabled policy to keep passwords. | Fix: Replace 'Does not control the messages' and the blanket prose claim that the existing policies do not govern messages with 'Keeping passwords through PasswordDeleteOnBrowserCloseEnabled also suppresses the password-bubble notice and Passwords page banner.' Cite https://learn.microsoft.com/deployedge/microsoft-edge-policies/clearbrowsingdataonexiteducationenabled and update the rendered note. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/clearbrowsingdataonexiteducationenabled
- [contradicted, blocker] Scope: New policy; Open questions: Edge version / absence: Microsoft has not published the Edge version adding ClearBrowsingDataOnExitEducationEnabled. | Found: Supported versions Windows: ≥ 161 macOS: ≥ 161 | Fix: Replace the version-unknown statement with 'ClearBrowsingDataOnExitEducationEnabled is supported on Windows and macOS from Edge version 161.' Remove the answered version question. Cite https://learn.microsoft.com/deployedge/microsoft-edge-policies/clearbrowsingdataonexiteducationenabled. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/clearbrowsingdataonexiteducationenabled
- [contradicted, blocker] Scope: New policy; Open questions: macOS / absence: Microsoft has not published the new policy's supported platforms or whether it applies on macOS. | Found: Windows: ≥ 161 macOS: ≥ 161 Android: Not supported iOS: Not supported | Fix: Replace the platform-unknown statement with 'The new policy supports Windows and macOS from Edge 161; Android and iOS are not supported.' Remove the answered macOS question. Cite https://learn.microsoft.com/deployedge/microsoft-edge-policies/clearbrowsingdataonexiteducationenabled. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/clearbrowsingdataonexiteducationenabled
- [contradicted, blocker] Open questions: password notices / absence: Whether password notices still appear when passwords are exempted from deletion remains undocumented. | Found: The notice in the password bubble and on the Passwords settings page is only shown when saved passwords are deleted, so it isn't shown if you configure the PasswordDeleteOnBrowserCloseEnabled policy to keep passwords. | Fix: Remove this answered Open questions bullet. The correction to controls[2].note states the documented answer: keeping passwords suppresses the password-bubble notice and Passwords page banner. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/clearbrowsingdataonexiteducationenabled
- [contradicted, blocker] Open questions: per-profile applicability / absence: Whether the education policy applies per profile remains undocumented. | Found: Per Profile: Yes | Fix: Remove 'Does the policy apply per profile' from the final Open questions bullet: the policy reference explicitly says 'Per Profile: Yes'. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/clearbrowsingdataonexiteducationenabled
- [contradicted, blocker] Open questions: recommended policy / absence: Whether the education policy can be recommended so users can override it remains undocumented. | Found: Can be mandatory: Yes Can be recommended: No | Fix: Remove the rest of the final Open questions bullet: Microsoft states that the policy cannot be recommended. This does not mean users cannot dismiss the exit warning; that is separately documented. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/clearbrowsingdataonexiteducationenabled
- [contradicted, blocker] Risk assessment: Change & support; rationale: impact / behaviour: Users in organisations enforcing clear-on-exit will see an exit warning and password notices without exceptions. | Found: These messages are never shown in Microsoft Edge kiosk mode. The warning when the browser closes isn't shown for profiles that are deleted when the browser closes, such as when the ForceEphemeralProfiles policy is enabled. | Fix: Replace the unqualified user-visibility sentences in Change & support and the impact rationale with 'Eligible users see messages when ClearBrowsingDataOnExit requires deletion and the education policy is enabled or unconfigured. Kiosk mode shows none; ephemeral profiles do not show the exit warning, which users can also dismiss with Don't show again. Password notices appear only when saved passwords are deleted.' Cite https://learn.microsoft.com/deployedge/microsoft-edge-policies/clearbrowsingdataonexiteducationenabled. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/clearbrowsingdataonexiteducationenabled
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [unsupported, minor] rationale: impact / behaviour: All other tenants see nothing from the change. | Found: Searched: ClearBrowsingDataOnExitEducationEnabled messages ClearBrowsingDataOnExit disabled unconfigured organizations affected. Read the roadmap, education policy and deletion policy; they describe the required-deletion case, not every other tenant configuration. | Fix: Replace 'other tenants see nothing' with 'the roadmap does not describe other tenants as affected', matching the narrower statement in Why it matters.
-->
