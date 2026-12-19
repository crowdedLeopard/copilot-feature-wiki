---
title: "Microsoft Edge: links can open an installed Progressive Web App instead of a browser tab"
slug: "microsoft-edge-v-145-navigation-management-for-progress-web-apps"
roadmapId: 551198
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "From Edge 145, when a user clicks a link, Edge decides whether to launch an installed Progressive Web App (PWA) or open a browser tab. No admin switch for this behaviour is documented; brief the helpdesk."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "unknown"
  notes: "Not yet published. The Edge 145 release note and the Microsoft Edge for Business page name no licence for this feature, and no meter is documented for it at the time of writing (December 2026)."
audiences: ["service-owner","change-adoption","end-user"]
tags: ["microsoft-edge","web-apps","group-policy","user-experience"]
sources:
  - title: "Microsoft 365 Roadmap 551198"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=551198"
    kind: "roadmap"
  - title: "Archived release notes for Microsoft Edge Stable Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-archive-stable-channel"
    kind: "learn"
  - title: "Handle links to a PWA - Microsoft Edge Developer documentation"
    url: "https://learn.microsoft.com/microsoft-edge/progressive-web-apps/how-to/handle-urls"
    kind: "learn"
  - title: "Microsoft Edge Browser Policy Documentation WebAppSettings"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/webappsettings"
    kind: "learn"
  - title: "Microsoft Edge for Business"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-for-business"
    kind: "learn"
  - title: "Whether users can install web apps from Microsoft Edge (Group Policy (Administrative Templates))"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/webappinstallbyuserenabled"
    kind: "learn"
  - title: "Which web apps are force-installed, and whether each opens in a tab or a window (Group Policy (Administrative Templates))"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/webappinstallforcelist"
    kind: "learn"
videos: []
related: ["microsoft-edge-v-145-introducing-a-new-policy-that-can-enable-disable-web-app-installation","group-policy"]
controls:
  - governs: "Whether links open in an installed PWA or a browser tab, set by policy"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no Edge policy for this at the time of writing (December 2026). WebAppSettings lists no link-handling field."
  - governs: "Whether users can install web apps from Microsoft Edge"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Enable User Web App Install From Browser"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/webappinstallbyuserenabled"
    api:
      kind: "other"
      call: "Registry value WebAppInstallByUserEnabled (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/webappinstallbyuserenabled"
    note: "Edge 145 or later on Windows and macOS. Needs a browser restart. Does not affect WebAppInstallForceList."
  - governs: "Which web apps are force-installed, and whether each opens in a tab or a window"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Configure list of force-installed Web Apps"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/webappinstallforcelist"
    api:
      kind: "other"
      call: "Registry value WebAppInstallForceList (REG_SZ) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/webappinstallforcelist"
    note: "default_launch_container sets how the app opens; a new tab is the default. Users can't uninstall these apps."
  - governs: "Whether one installed PWA handles links automatically, per user"
    scope: "user"
    ui:
      surface: "Microsoft Edge (user settings)"
      path: "edge://apps > PWA > Details > Link handling"
      docs: "https://learn.microsoft.com/microsoft-edge/progressive-web-apps/how-to/handle-urls"
    api: null
    note: "User-side opt-out documented for automatic link handling; not stated to govern the version 145 change."
confidence: "medium"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2026-02-19T00:15:25"
changes:
  - date: "2026-12-12"
    note: "New briefing: Edge 145 PWA navigation management, with the web app install policies and the per-app link handling toggle."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 3 of 43 statements not yet confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 47 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-19"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 47
  confirmed: 44
  unconfirmed: 3
  contradicted: 0
  attempts: 1
  hash: "cce1910a3c352b7f93d2f37dd5f2017a"
---

## What's changing

Microsoft Edge now decides, when a user clicks a link, whether to launch an installed Progressive Web App (PWA, a website installed from the browser so it runs in its own app window) or to open a new browser tab. The roadmap item and the Edge release notes describe it in the same words: Microsoft Edge "has improved how a Progressive Web App (PWA) handles user navigation", to give users "a more seamless experience".

Microsoft has not described the rules Edge uses to make that choice, whether the change is on for everyone or rolled out gradually, or whether an administrator can change it. What follows about its behaviour is the roadmap's description.

Microsoft's developer documentation separately describes automatic link handling for installed PWAs: the operating system launches a PWA for links within the app's scope when the PWA was installed from the Microsoft Store on Windows, or was installed with Microsoft Edge and Edge is the default browser. Users can turn this off per app at `edge://apps`. Microsoft has not said how the version 145 change relates to that behaviour.

The roadmap item is **Launched**, General Availability, with a target of February CY2026, for the Worldwide (Standard Multi-Tenant) cloud on the Web platform. The release notes list it under Edge Version 145.0.3800.58, released to the Stable channel on February 14, 2026.

## Why it matters

Where a link lands is something users notice immediately. A link to a line-of-business web app that used to open in a tab may now open the installed app window, or the reverse, and users will ask the helpdesk why. The change matters most where you force-install web apps with policy or let users install them, because those apps are the ones Edge can now route links into.

Microsoft has not stated what happens on arrival or whether the behaviour can be turned off by policy. No source says it changes anything for users without installed PWAs. The practical lever an administrator has today is which web apps are installed at all, through the install policies in the table below.

## Risk assessment

**Data exposure**
- No change described: the feature routes a link to an app window or a tab and reads no new data. Content opens under the same browser profile either way.

**Security & identity**
- No change described to sign-in or identity. Which apps can capture links depends on which PWAs are installed, which `WebAppInstallByUserEnabled` and `WebAppInstallForceList` govern.

**Autonomy & actions**
- The browser makes the tab-or-app choice for the user. Microsoft has not published the rules it uses, so test your installed business apps before assuming where their links open.

**Change & support**
- Users with installed PWAs may find links opening in a separate window. Microsoft Learn documents no Edge policy to set this behaviour at the time of writing (December 2026); the per-app **Link handling** toggle at `edge://apps` is a user setting.

## Cost and licensing

- **Licence:** Not yet published. The Edge 145 release note and the [Microsoft Edge for Business](https://learn.microsoft.com/deployedge/microsoft-edge-for-business) page name no licence for this feature.
- **Meter:** none is documented for this feature at the time of writing (December 2026).
- **Indirect costs:** helpdesk time for "why did this link open in a window" calls, and admin time to test force-installed web apps on Edge 145 or later.

## Scope

- **Who:** users of Microsoft Edge 145 or later who have installed web apps (PWAs). Users with no installed PWAs are not described as affected.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Platforms:** Web, as the roadmap record lists. Microsoft has not listed desktop operating systems for this feature; the related install policy `WebAppInstallByUserEnabled` is supported on Windows and macOS from version 145.
- **Rollout:** Edge Stable channel, Version 145.0.3800.58 (February 14, 2026).
- **Related developer behaviour:** automatic link handling applies when the PWA came from the Microsoft Store on Windows, or was installed with Edge and Edge is the default browser.

## Governance guidance

### Before rollout
- Take stock of the web apps you force-install with `WebAppInstallForceList`, and note which use `default_launch_container` set to `window`.
- Decide whether users should install web apps themselves, and set `WebAppInstallByUserEnabled` to Disabled if not; the change takes effect after a browser restart.
- Test links into your main business PWAs on Edge 145 or later to see whether they open in the app or a tab.

### At rollout
- Tell the helpdesk that links may now open in an installed app window, and that users can switch off **Link handling** per app at `edge://apps` > **Details**.
- Publish a short note for users of installed business apps describing where links to those apps now open.

### After rollout
- Track helpdesk calls about links opening in the wrong window and feed recurring apps back into the force-install list review.
- Check the Edge release notes and the Edge policy reference for a policy that sets PWA navigation behaviour.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether links open in an installed PWA or a browser tab, set by policy</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no Edge policy for this at the time of writing (December 2026). WebAppSettings lists no link-handling field.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users can install web apps from Microsoft Edge</strong><br><small>User</small><br><small class="controls__note">Edge 145 or later on Windows and macOS. Needs a browser restart. Does not affect WebAppInstallForceList.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Enable User Web App Install From Browser <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/webappinstallbyuserenabled" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value WebAppInstallByUserEnabled (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/webappinstallbyuserenabled" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which web apps are force-installed, and whether each opens in a tab or a window</strong><br><small>User</small><br><small class="controls__note">default_launch_container sets how the app opens; a new tab is the default. Users can't uninstall these apps.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Configure list of force-installed Web Apps <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/webappinstallforcelist" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value WebAppInstallForceList (REG_SZ) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/webappinstallforcelist" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether one installed PWA handles links automatically, per user</strong><br><small>User</small><br><small class="controls__note">User-side opt-out documented for automatic link handling; not stated to govern the version 145 change.</small></td><td data-label="Admin UI"><strong>Microsoft Edge (user settings)</strong><br>edge://apps › PWA › Details › Link handling <a href="https://learn.microsoft.com/microsoft-edge/progressive-web-apps/how-to/handle-urls" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- No Edge policy that sets whether links open in an installed PWA or a tab is documented at the time of writing (December 2026). The `WebAppSettings` policy configures installed web apps but lists no link-handling field.
- `WebAppInstallByUserEnabled` (Edge 145 and later) does not affect `WebAppInstallForceList`: force-installed apps are installed regardless of it. Disabling it also excludes the "apps" data type from sync.
- The **Link handling** toggle at `edge://apps` is documented in Microsoft's developer documentation for automatic link handling; Microsoft has not said whether it also governs the version 145 behaviour.

## Open questions

- What rules does Edge 145 use to decide between launching an installed PWA and opening a tab? Watch the Edge release notes.
- Will Microsoft add an Edge policy to set or disable PWA navigation management? Watch the Edge policy reference and release notes.
- Does the per-app **Link handling** toggle at `edge://apps` turn off the version 145 behaviour, or only the operating-system link handling it was documented for?
- Was the change on for all users from Version 145.0.3800.58, or released gradually?

<!-- rationale
risk: Low. The change decides where a link opens for apps users already have installed; it reaches no new data and acts on nothing by itself.
cost: Low. The only cost the sources show is helpdesk and communication time; Microsoft has published no licence or meter for this feature.
impact: Medium. Users who have installed web apps from Edge may see links open in an app window instead of a tab; users with no installed PWAs see no difference.
-->

<!-- verifier-findings (2026-12-19, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Data exposure; rationale: risk / behaviour: The change reads or reaches no new data. | Found: Searched: '"Microsoft Edge" "navigation management" "data"' and 'Microsoft Edge PWA navigation same profile data access sign in navigation management'; read Edge 145 notes, Handle links to a PWA and PWA overview; none guarantees no new data access. | Fix: Replace the Data exposure bullet with 'No change to data exposure is described in the roadmap or Edge 145 release entry.' Remove 'it reaches no new data' from the risk rationale.
- [unsupported, major] Risk assessment: Data exposure / behaviour: Content opens under the same browser profile whether Edge selects the PWA or a browser tab. | Found: Searched: 'Microsoft Edge PWA navigation same profile data access sign in navigation management'; read Edge 145 notes, Handle links to a PWA, Use PWAs and Edge for Business; none specifies the profile selected by both version 145 navigation routes. | Fix: Remove 'Content opens under the same browser profile either way.'
- [unsupported, major] rationale: impact (factual premise) / behaviour: Users with no installed PWAs see no difference. | Found: Searched: '"Edge" "navigation management" "without" "PWA"'; read the roadmap and Edge 145 Stable entry; neither guarantees an unchanged experience for users without installed PWAs. | Fix: Replace 'users with no installed PWAs see no difference' with 'the sources do not describe an effect on users without installed PWAs'. This corrects the factual premise, not the Medium impact judgement.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: PWA definition / behaviour: A PWA is a web application that can be installed from a supporting browser and run as an app. | Found: They can either be used directly in a web browser, like a website, or installed on a device from an app store, or by using the app installation feature of a supporting browser. | Fix: Add https://learn.microsoft.com/microsoft-edge/progressive-web-apps/ to sources for the introductory PWA definition. | Source: https://learn.microsoft.com/microsoft-edge/progressive-web-apps/
- [supported, minor] controls[3].ui; What's changing; Risk assessment; Governance guidance: At rollout; Governance controls / admin-path: Users can opt out of automatic link handling at edge://apps > PWA > Details > Link handling. | Found: In Microsoft Edge, navigate to edge://apps. Find the PWA you want to disable automatic link handling for and click Details. On the PWA details page, under the Link handling section, click the toggle button. | Fix: Keep the cited route but add: 'Use Progressive Web Apps gives edge://apps > app > Open > Details for reaching app details.' Cite https://learn.microsoft.com/microsoft-edge/progressive-web-apps/ux alongside the link-handling article. | Source: https://learn.microsoft.com/microsoft-edge/progressive-web-apps/how-to/handle-urls
-->
