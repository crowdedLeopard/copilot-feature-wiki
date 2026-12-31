---
title: "Microsoft Edge: redesigned network error pages with accessibility improvements"
slug: "microsoft-edge-modernized-network-error-pages"
roadmapId: 583239
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "Edge plans new styling and accessibility improvements for the pages users see when a site cannot be reached; Microsoft says error page behaviour and enterprise policies stay the same. No admin switch for the design is documented: brief the helpdesk."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "February CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "high"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "unknown"
  notes: "Not yet published. The roadmap item and the Microsoft Edge for Business page on Microsoft Learn name no licence or charge for the browser or for this change."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["microsoft-edge","accessibility","user-experience","group-policy","privacy"]
sources:
  - title: "Microsoft 365 Roadmap 583239"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=583239"
    kind: "roadmap"
  - title: "Microsoft Edge - Policies"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies"
    kind: "learn"
  - title: "Release notes for Microsoft Edge Beta Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-beta-channel"
    kind: "learn"
  - title: "Microsoft Edge for Business"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-for-business"
    kind: "learn"
  - title: "Whether Edge uses a web service to suggest URLs and searches on network errors (Group Policy (Administrative Templates))"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/alternateerrorpagesenabled"
    kind: "learn"
  - title: "Whether Edge uses a web service to probe network connectivity for navigation errors (Group Policy (Administrative Templates))"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/resolvenavigationerrorsusewebservice"
    kind: "learn"
  - title: "Whether users can play the surf game when the device is offline (Group Policy (Administrative Templates))"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/allowsurfgame"
    kind: "learn"
  - title: "Configure Microsoft Edge with the Microsoft Edge management service"
    url: "https://learn.microsoft.com/deployedge/configure-edge-with-edge-management-service"
    kind: "learn"
videos: []
related: ["microsoft-edge-v-156-improvements-to-site-permissions-user-interfaces","microsoft-edge-pdf-viewer-performance-improvement-and-minor-visual-updates","group-policy"]
controls:
  - governs: "Whether to keep the previous network error page design"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn's Edge policy reference lists no policy for the error page design at the time of writing (December 2026)."
  - governs: "Whether Edge uses a web service to suggest URLs and searches on network errors"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Suggest similar pages when a webpage can't be found"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/alternateerrorpagesenabled"
    api:
      kind: "other"
      call: "Registry value AlternateErrorPagesEnabled (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/alternateerrorpagesenabled"
    note: "Existing policy. Disabled: no web service calls and a standard error page is shown. Not configured: the user's toggle decides. Does not apply to Microsoft account profiles."
  - governs: "Whether Edge uses a web service to probe network connectivity for navigation errors on Windows 8 and later"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Enable resolution of navigation errors using a web service"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/resolvenavigationerrorsusewebservice"
    api:
      kind: "other"
      call: "Registry value ResolveNavigationErrorsUseWebService (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/resolvenavigationerrorsusewebservice"
    note: "Existing policy. The web-service versus native-API choice applies on Windows 8 and later; on other operating systems, Edge always uses native APIs to resolve connectivity issues. Not configured: the user's toggle decides."
  - governs: "Whether users can play the surf game when the device is offline"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Allow surf game"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/allowsurfgame"
    api:
      kind: "other"
      call: "Registry value AllowSurfGame (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/allowsurfgame"
    note: "Existing policy. Enabled or not configured: users can play. Mandatory only; requires a browser restart."
confidence: "low"
created: "2026-12-24"
updated: "2026-12-24"
roadmapModified: "2026-12-24T00:00:52"
changes:
  - date: "2026-12-24"
    note: "New briefing on the planned redesign of Edge network error pages, with the existing error-page policies for reference."
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 50 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-24"
    note: "Corrected: the connectivity-probing policy's web-service choice applies on Windows 8 and later, as other systems always use native APIs; added the edge://policy source."
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 54 statements not yet confirmed"
  - date: "2026-12-31"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 54 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-31"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 54
  confirmed: 54
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "d338af7d9bbcece7d0382cb7767b0a15"
---

## What's changing

Microsoft plans to restyle the built-in network error pages in Microsoft Edge, the pages shown when a site cannot be reached, using what the roadmap item calls "the latest Edge UI design system", with accessibility improvements. Microsoft Learn does not describe this change yet at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description.

The roadmap item states that existing error page functionality, offline behaviour and enterprise policies remain unchanged. It does not say which accessibility improvements are planned, whether the new pages switch on by default, or which Edge version brings them.

The item is **In development**, with a target of **February CY2027** for General Availability. It lists the Worldwide (Standard Multi-Tenant) cloud and the Web platform. No preview date is given.

## Why it matters

This is a redesign of a page Edge users already see, so plan for it reaching users, although Microsoft has not stated whether it is on when it lands or how it is delivered. The practical effect for a service owner is on support: helpdesk scripts, knowledge articles and training material that show screenshots of the current error page will look out of date, and users who rely on assistive technology may find the page reads differently.

Because the roadmap item states that enterprise policies remain unchanged, the existing policies that shape error pages (web-service suggestions for mistyped or unreachable addresses, connectivity probing and the offline surf game) should keep doing what they do today. Confirm that on a pilot ring once the new pages appear.

## Risk assessment

**Data exposure**
- No change described: the roadmap item presents a visual and accessibility update and states that error page functionality is unchanged. Whether Edge calls a web service from the error page is still set by the **Suggest similar pages when a webpage can't be found** and **Enable resolution of navigation errors using a web service** policies. The web-service versus native-API choice applies on Windows 8 and later; on other operating systems, Edge always uses native APIs to resolve connectivity issues.

**Security & identity**
- No change described: the item names no new sign-in, permission or identity behaviour.

**Autonomy & actions**
- No change: the error page takes no action on the user's behalf in anything the roadmap describes.

**Change & support**
- Screenshots in helpdesk scripts and user guides will no longer match what users see. Microsoft Learn documents no policy to keep the previous design at the time of writing (December 2026), so plan to update the material rather than defer the change.
- Users of screen readers and high-contrast modes may notice the accessibility changes first; Microsoft has not described them.

## Cost and licensing

Microsoft has not published a licence or charge for this change. The roadmap item names none, and the [Microsoft Edge for Business](https://learn.microsoft.com/deployedge/microsoft-edge-for-business) page on Microsoft Learn names no licence for the browser.

The indirect cost is admin and support time: refreshing screenshots in knowledge articles and checking the new pages with assistive technology on a pilot ring.

## Scope

- **Who:** Microsoft Edge users; the roadmap item does not narrow it to work profiles or Edge for Business.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap item lists it.
- **Platforms:** Web, as the roadmap item lists it. Microsoft has not said which desktop or mobile versions of Edge receive the new pages.
- **Rollout:** In development, targeted for February CY2027. The Edge version and release channel are not yet published.
- **Prerequisites and roles:** none stated for the design change itself.

## Governance guidance

### Before rollout
- Record which error-page policies you set today (AlternateErrorPagesEnabled, ResolveNavigationErrorsUseWebService, AllowSurfGame) so you can compare after the update.
- Identify knowledge articles and helpdesk scripts that show the current Edge network error page, and assign someone to refresh them.
- Watch the Edge Beta and Stable release notes for the version that introduces the new error pages.

### At rollout
- Check on a pilot device that the error-page policies still show their configured values at edge://policy, as the roadmap item states they remain unchanged.
- Test the new page with the screen reader and contrast settings your organisation supports.
- Brief the helpdesk that the page looks different while its behaviour is meant to be the same.

### After rollout
- Replace screenshots in user guidance with the new design.
- Report accessibility regressions through the Edge feedback dialog (Alt + Shift + I).

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether to keep the previous network error page design</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn's Edge policy reference lists no policy for the error page design at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Edge uses a web service to suggest URLs and searches on network errors</strong><br><small>User</small><br><small class="controls__note">Existing policy. Disabled: no web service calls and a standard error page is shown. Not configured: the user's toggle decides. Does not apply to Microsoft account profiles.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Suggest similar pages when a webpage can't be found <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/alternateerrorpagesenabled" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value AlternateErrorPagesEnabled (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/alternateerrorpagesenabled" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Edge uses a web service to probe network connectivity for navigation errors on Windows 8 and later</strong><br><small>User</small><br><small class="controls__note">Existing policy. The web-service versus native-API choice applies on Windows 8 and later; on other operating systems, Edge always uses native APIs to resolve connectivity issues. Not configured: the user's toggle decides.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Enable resolution of navigation errors using a web service <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/resolvenavigationerrorsusewebservice" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value ResolveNavigationErrorsUseWebService (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/resolvenavigationerrorsusewebservice" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can play the surf game when the device is offline</strong><br><small>User</small><br><small class="controls__note">Existing policy. Enabled or not configured: users can play. Mandatory only; requires a browser restart.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Allow surf game <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/allowsurfgame" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value AllowSurfGame (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/allowsurfgame" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no policy that keeps the previous error page design at the time of writing (December 2026); the first row records that gap. The other rows are existing policies that govern what error pages do, not how they look. The roadmap item states that enterprise policies remain unchanged, so they are listed for reference rather than as controls over the redesign. Two of them, when left unconfigured, follow the user's own toggle under Services at edge://settings/privacy; setting them as mandatory policy locks that toggle.

## Open questions

- Which Edge version and release channel bring the new network error pages, and will they appear in Beta first? Watch the Edge Beta release notes.
- Do the new pages switch on for everyone, or is there a temporary policy or flag to keep the previous design? Watch the Edge policy reference and Message center.
- Which accessibility improvements are included, for example screen reader labelling or contrast changes? Watch the Edge release notes.
- Does the redesign reach Edge on macOS, iOS and Android as well as Windows? Watch the roadmap item and release notes.

<!-- rationale
risk: Low. The roadmap item states that existing error page functionality, offline behaviour and enterprise policies remain unchanged, so the change is visual and reaches no new data.
cost: Low. The only cost the sources show is time to update helpdesk screenshots and user guidance; Microsoft has published no licence or charge for this change.
impact: High. The network error page is what Edge shows when a site cannot be reached, so most users will meet the new design at some point.
-->

<!-- verifier-findings (2026-12-31, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[2].note; Risk assessment: Data exposure; Governance controls table / behaviour: The web-service versus native-API choice applies on Windows 8 and later; other operating systems always use native APIs. | Found: Except on Windows 8 and later versions of Windows, Microsoft Edge always uses native APIs to resolve connectivity issues. | Fix: Replace this operating-system explanation in the note, rendered table and Data exposure paragraph with: "The policy reference says that, except on Windows 8 and later, Edge always uses native APIs; Microsoft's privacy article instead says Windows uses a Windows captive portal service and non-Windows platforms use the Microsoft Edge captive portal service." Add https://learn.microsoft.com/legal/microsoft-edge/privacy#resolve-navigation-errors to sources. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/resolvenavigationerrorsusewebservice
- [supported, minor] Governance controls: closing paragraph / admin-path: The two web-service policies' user toggles are under Services at edge://settings/privacy. | Found: If you don't configure this policy, Microsoft Edge respects the user preference that's set under Services at edge://settings/privacy. | Fix: Replace the final sentence with: "When these policies are not configured, Edge respects the user's preference; mandatory policy prevents users changing the corresponding toggle." The two policy references support that behaviour, but https://learn.microsoft.com/legal/microsoft-edge/privacy locates the toggles under Search and connected experiences. Add that privacy article to sources. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/resolvenavigationerrorsusewebservice
-->
