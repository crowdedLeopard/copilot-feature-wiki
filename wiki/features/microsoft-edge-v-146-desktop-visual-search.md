---
title: "Microsoft Edge: send images to Bing Visual Search from the desktop search bar on Windows"
slug: "microsoft-edge-v-146-desktop-visual-search"
roadmapId: 508519
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "Edge's desktop search bar on Windows can send images to Bing Visual Search. It is on unless the VisualSearchEnabled policy is disabled, so decide whether images may go to Bing and set the policy."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "March CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "low"
defaultState: "on"
action: "act-now"
licensing:
  model: "unknown"
  notes: "The release notes and the VisualSearchEnabled policy page name no licence or charge for Desktop Visual Search. Not yet published."
audiences: ["m365-admin","security","end-user"]
tags: ["microsoft-edge","group-policy","edge-search-bar"]
sources:
  - title: "Microsoft Edge: v.146 - Desktop Visual Search"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=508519"
    kind: "roadmap"
  - title: "Archived release notes for Microsoft Edge Stable Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-archive-stable-channel"
    kind: "learn"
  - title: "VisualSearchEnabled"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/visualsearchenabled"
    kind: "learn"
  - title: "SearchbarAllowed"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/searchbarallowed"
    kind: "learn"
  - title: "SearchbarIsEnabledOnStartup"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/searchbarisenabledonstartup"
    kind: "learn"
  - title: "User data and privacy in Microsoft Edge"
    url: "https://learn.microsoft.com/legal/microsoft-edge/privacy"
    kind: "learn"
videos: []
related: ["microsoft-edge-top-sites-in-edge-search-bar","microsoft-edge-ask-copilot-about-an-image"]
controls:
  - governs: "Whether users can use Edge visual search, which the release notes name as the control for Desktop Visual Search"
    scope: "other"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Visual search enabled"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/visualsearchenabled"
    api:
      kind: "other"
      call: "Registry value VisualSearchEnabled (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/visualsearchenabled"
    note: "Enabled or not configured means visual search is on. Per profile; does not apply to profiles signed in with a Microsoft account. Recommended form lets users override."
  - governs: "Whether users can open the Edge search bar on the Windows desktop"
    scope: "other"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Enable the Search bar"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/searchbarallowed"
    api:
      kind: "other"
      call: "Registry value SearchbarAllowed (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/searchbarallowed"
    note: "Disabling it disables the search bar for all profiles. Windows only, version 117 or later; needs a browser restart."
  - governs: "Whether the Edge search bar starts running at Windows startup"
    scope: "other"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Allow the Search bar at Windows startup"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/searchbarisenabledonstartup"
    api:
      kind: "other"
      call: "Registry value SearchbarIsEnabledOnStartup (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/searchbarisenabledonstartup"
    note: "Not configured: the search bar does not start at Windows startup. Has no effect if SearchbarAllowed disables the search bar."
confidence: "medium"
created: "2026-12-07"
updated: "2026-12-07"
roadmapModified: "2026-03-16T23:00:10"
changes:
  - date: "2026-12-07"
    note: "New briefing: Desktop Visual Search in the Edge search bar, with the VisualSearchEnabled and search bar policies."
  - date: "2026-12-07"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 68 statements not yet confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 69 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 68 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-26"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 68
  confirmed: 67
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "5c334a75fb0c021a957f6285b7e8789a"
---

## What's changing

Microsoft Edge's desktop search bar on Windows gains Desktop Visual Search: users can send an image to Bing Visual Search from the search bar. The roadmap item says Bing then identifies images, people, animals and shows, extracts, copies and translates text while keeping its format, helps answer questions, and finds products, fashion, recipes and locations. The search bar is an Edge search box that users run on the Windows desktop to search the web; it opens web searches in Edge and is launched from the **More tools** menu or the Edge jump list.

The roadmap and the release notes say administrators control availability with the **VisualSearchEnabled** policy. That policy's page says that if the policy is enabled or not configured, visual search is enabled, so the feature reaches users unless an administrator has disabled it. The policy page itself describes visual search through image hover, the context menu and search in the sidebar, and does not mention the search bar; the link between this feature and the policy comes from the release notes.

The roadmap item is **Launched**, targeted for March CY2026, for Edge version 146, on Windows devices, at General Availability in the Worldwide (Standard Multi-Tenant) cloud. The Edge Stable release notes list Desktop Visual Search under version 146.0.3856.59 (March 13, 2026), and also under version 144.0.3719.82 (January 16, 2026), where it is marked as a controlled feature rollout.

## Why it matters

This is a new route for images to leave the device for Bing Visual Search, from the desktop search bar rather than from a web page. An image that shows internal text, such as a screenshot of a document, goes the same way as a photo. Microsoft's Edge privacy article does not describe how images sent to Bing Visual Search are handled.

If nobody acts, the feature is available wherever the VisualSearchEnabled policy is not configured and users can open the search bar. Organisations that already disable visual search in Edge should confirm the search bar follows the same setting; organisations that have never set the policy should decide now, because the feature has been launched since March 2026.

## Risk assessment

**Data exposure**
- Images a user sends from the search bar go to Bing Visual Search, which the roadmap says extracts and translates their text. A screenshot of a confidential document is exposed the same way as a photo. Disabling **VisualSearchEnabled** is the control the release notes name.
- Microsoft's Edge privacy article describes no handling for images sent to Bing Visual Search, so treat it as you treat other Bing web searches from Edge until Microsoft says otherwise.

**Security & identity**
- The VisualSearchEnabled page says the policy does not apply to a profile signed in with a Microsoft account. On devices where users also run a personal profile, the policy alone may not cover them; **SearchbarAllowed**, which does apply to Microsoft account profiles, turns the whole search bar off.

**Autonomy & actions**
- No change: the roadmap describes a user choosing to send an image; nothing is described as acting on its own.

**Change & support**
- The release notes list the feature as a controlled feature rollout in version 144, so users may see it at different times. Expect questions from users who find the option in the search bar on some devices and not others.

## Cost and licensing

The Edge Stable release notes and the VisualSearchEnabled policy page name no licence, plan or charge for Desktop Visual Search, and no meter is documented for it at the time of writing (December 2026). Licensing is therefore Not yet published.

The indirect cost is admin time: deciding the policy value, deploying it through Group Policy or your device management tool, and telling users whether the option is available.

## Scope

- **Users:** people on Windows devices who open the Edge desktop search bar. The roadmap says the feature is available on Windows devices.
- **Version:** the roadmap item is for Edge version 146; the release notes also list it under version 144.0.3719.82 as a controlled feature rollout.
- **Policy reach:** VisualSearchEnabled is supported on Windows from version 95, applies per profile, refreshes without a browser restart, and does not apply to profiles signed in with a Microsoft account. SearchbarAllowed and SearchbarIsEnabledOnStartup are Windows-only, from version 117, are not per profile and need a browser restart.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.

## Governance guidance

### Before rollout
- Decide with your security or data protection lead whether users may send images to Bing Visual Search from managed devices.
- Check whether VisualSearchEnabled is already set in your Edge Group Policy objects or device configuration, and whether it is set as mandatory or recommended.
- Check whether SearchbarAllowed is set, since disabling it removes the search bar for all profiles.

### At rollout
- Set VisualSearchEnabled to Disabled (mandatory) where images must not go to Bing; the recommended form lets users override it.
- Set SearchbarAllowed to Disabled on devices where personal Microsoft account profiles are allowed and the search bar should not be used at all.
- Tell users whether Desktop Visual Search is available and what may not be sent to it.

### After rollout
- Confirm on a test device in each profile type that the search bar shows or hides the visual search option as intended.
- Watch the Edge Stable release notes and the VisualSearchEnabled page for a change to which surfaces the policy covers.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can use Edge visual search, which the release notes name as the control for Desktop Visual Search</strong><br><small class="controls__note">Enabled or not configured means visual search is on. Per profile; does not apply to profiles signed in with a Microsoft account. Recommended form lets users override.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Visual search enabled <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/visualsearchenabled" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value VisualSearchEnabled (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/visualsearchenabled" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can open the Edge search bar on the Windows desktop</strong><br><small class="controls__note">Disabling it disables the search bar for all profiles. Windows only, version 117 or later; needs a browser restart.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Enable the Search bar <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/searchbarallowed" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value SearchbarAllowed (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/searchbarallowed" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the Edge search bar starts running at Windows startup</strong><br><small class="controls__note">Not configured: the search bar does not start at Windows startup. Has no effect if SearchbarAllowed disables the search bar.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Allow the Search bar at Windows startup <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/searchbarisenabledonstartup" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value SearchbarIsEnabledOnStartup (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/searchbarisenabledonstartup" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

VisualSearchEnabled is the control Microsoft names for this feature. It can be set as mandatory or as recommended; the recommended path sits under **Microsoft Edge - Default Settings (users can override)**, so only the mandatory form enforces the choice. It does not apply to profiles signed in with a Microsoft account. The policy page notes that visual search in Web Capture is managed separately by the WebCaptureEnabled policy.

SearchbarAllowed is a broader lever: disabling it disables the search bar for all profiles, including Microsoft account profiles, and removes it from the **More tools** menu and the jump list, taking web search from the desktop with it. SearchbarIsEnabledOnStartup only decides whether the search bar starts with Windows; if SearchbarAllowed disables the search bar, it does not start. Both search bar policies need a browser restart to take effect.

## Open questions

- Will Microsoft update the VisualSearchEnabled page to list the desktop search bar alongside image hover, the context menu and the sidebar? Watch the policy page.
- VisualSearchEnabled is per profile while the search bar is not: which profile's setting governs visual search in the search bar when a device has both a work and a personal profile?
- How does Bing handle images sent from the search bar by users signed in with a Microsoft Entra ID work profile, and for how long are they kept? Watch the Edge privacy article.
- Is any licence or usage reporting planned for Desktop Visual Search? Watch the Edge release notes.

<!-- rationale
risk: Medium. Users can send images, which may show work content, to Bing Visual Search, and the controlling policy is enabled when not configured; one Group Policy setting turns it off.
cost: Low. The only cost the sources show is admin time to set the policy and tell users; Microsoft publishes no licence or charge for this feature.
impact: Low. Only Windows users who open the Edge search bar meet it; by default the search bar does not start at Windows startup.
-->

<!-- verifier-findings (2026-12-26, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Governance controls: SearchbarAllowed paragraph / behaviour: Disabling SearchbarAllowed removes the search bar from the More tools menu and jump list. | Found: Searched: 'Microsoft Edge SearchbarAllowed disabled removes More tools jump list menu entries'; read SearchbarAllowed and returned policy excerpts. They say the launch options will be disabled, not that the menu entries are removed. | Fix: Replace 'removes it from the **More tools** menu and the jump list' with 'disables the options to launch it from the **More tools** menu and the jump list', as documented at https://learn.microsoft.com/deployedge/microsoft-edge-policies/searchbarallowed.
-->
