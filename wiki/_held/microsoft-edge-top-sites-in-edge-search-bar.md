---
title: "Microsoft Edge: top sites in the Edge search bar"
slug: "microsoft-edge-top-sites-in-edge-search-bar"
roadmapId: 579193
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "Microsoft plans to show top sites in the Edge desktop search bar, which users can add, edit, remove or hide. Existing Edge policies already control it. Review them before the February CY2027 target."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "February CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "unknown"
  notes: "Not yet published. The roadmap item and the Edge policy pages name no licence for this feature, and the Microsoft Edge for Business page states none."
audiences: ["m365-admin","end-user","change-adoption"]
tags: ["microsoft-edge","policy","group-policy","user-experience","admin-controls"]
sources:
  - title: "Microsoft 365 Roadmap 579193"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=579193"
    kind: "roadmap"
  - title: "NewTabPageQuickLinksEnabled"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/newtabpagequicklinksenabled"
    kind: "learn"
  - title: "NewTabPageManagedQuickLinks"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/newtabpagemanagedquicklinks"
    kind: "learn"
  - title: "SearchbarAllowed"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/searchbarallowed"
    kind: "learn"
  - title: "NewTabPageHideDefaultTopSites"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/newtabpagehidedefaulttopsites"
    kind: "learn"
  - title: "Microsoft Edge - Policies"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies"
    kind: "learn"
  - title: "Microsoft Edge for Business"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-for-business"
    kind: "learn"
videos: []
related: ["microsoft-edge-upgraded-copilot-new-tab-page"]
controls:
  - governs: "Whether quick links and Top Sites in the search bar are shown"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Startup, home page and new tab page > Allow quick links on the new tab page"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/newtabpagequicklinksenabled"
    api:
      kind: "other"
      call: "Registry: SOFTWARE\\Policies\\Microsoft\\Edge, value NewTabPageQuickLinksEnabled (REG_DWORD); macOS preference key NewTabPageQuickLinksEnabled"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/newtabpagequicklinksenabled"
    note: "Disabling it hides quick links and Top Sites in the search bar. The description lists Microsoft account profiles, but the same page marks Microsoft-account applicability as No; applicability is unclear."
  - governs: "Which managed tiles appear in quick links and Top Sites in the search bar"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Startup, home page and new tab page > Set new tab page quick links"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/newtabpagemanagedquicklinks"
    api:
      kind: "other"
      call: "Registry: SOFTWARE\\Policies\\Microsoft\\Edge, value NewTabPageManagedQuickLinks (REG_SZ); macOS preference key NewTabPageManagedQuickLinks"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/newtabpagemanagedquicklinks"
    note: "Up to three tiles. Mandatory pins all tiles and users cannot delete them; recommended lets users edit and delete. Requires a browser restart."
  - governs: "Whether the Edge search bar is available at all (existing control, not specific to top sites)"
    scope: "other"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Enable the Search bar"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/searchbarallowed"
    api:
      kind: "other"
      call: "Registry: SOFTWARE\\Policies\\Microsoft\\Edge, value SearchbarAllowed (REG_DWORD)"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/searchbarallowed"
    note: "Disabling it disables the whole search bar for all profiles, not only top sites. Windows 117 or later; macOS not supported. Requires a browser restart."
  - governs: "Setting that governs only Top Sites in the search bar"
    scope: "other"
    ui: null
    api: null
    note: "Not yet documented. Today the list is governed together with new tab page quick links, or by switching off the search bar."
confidence: "medium"
created: "2026-11-18"
updated: "2026-12-03"
roadmapModified: "2026-12-02T23:58:27"
changes:
  - date: "2026-11-18"
    note: "First briefing for roadmap item 579193; controls are the two Edge quick links policies that Learn ties to Top Sites in the search bar."
  - date: "2026-11-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 58 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-18"
    note: "Corrected the Microsoft account applicability of NewTabPageQuickLinksEnabled: its description lists those profiles but the page marks Microsoft-account applicability as No, so it is now stated as unclear."
  - date: "2026-11-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 69 statements confirmed"
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 72 statements confirmed"
  - date: "2026-11-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 66 statements confirmed"
  - date: "2026-12-03"
    note: "Target moved from January to February CY2027; added the SearchbarAllowed policy as a broader control and the quick links URL rules."
  - date: "2026-12-03"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 60 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 3
verification:
  status: "held"
  date: "2026-12-03"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 60
  confirmed: 59
  unconfirmed: 1
  contradicted: 0
  attempts: 1
  hash: "2c932ac25d74f162459d4d0bb2e9e558"
---

## What's changing

The roadmap item says Microsoft is adding easy access to top sites in the Microsoft Edge search bar on desktop. According to the item, users can add, edit, remove or hide top sites, and administrators can control availability with the NewTabPageManagedQuickLinks and NewTabPageQuickLinksEnabled policies.

Microsoft Learn has no page for the feature itself at the time of writing (December 2026), so what follows about behaviour is the roadmap's description plus what the Edge policy pages state. Both named policy pages link their policy to this feature: the NewTabPageManagedQuickLinks page says "Quick links configured by this policy are also included in Top Sites in the Microsoft Edge search bar", and the NewTabPageQuickLinksEnabled page says "Disabling this policy also hides Top Sites in the Microsoft Edge search bar." The SearchbarAllowed policy page describes the search bar itself as a search box, powered by the Edge default search engine, that can be launched from the "More tools" menu or jump list in Microsoft Edge.

The roadmap status is In development, with a target date of February CY2027 (moved from January CY2027 since the previous version of this page) and a release phase of General Availability. The cloud listed is Worldwide (Standard Multi-Tenant) and the platform listed is Web. These dates are Microsoft's targets, not commitments.

## Why it matters

This is a small interface change, but it adds a visible list of sites to a box users can open from the desktop. Microsoft has not stated whether the list appears by default or has to be switched on, so plan on the assumption that some desktop users may see it from the target date.

The useful part for a service owner is that the controls exist already. If your organisation fixes new tab page quick links or hides them, those same policies are documented to carry over to Top Sites in the search bar, so the work is a check of current policy, not a new rollout.

## Risk assessment

**Data exposure**

- The NewTabPageManagedQuickLinks page says Edge builds new tab page quick links by default from "user-added shortcuts and top sites based on browsing history". Whether Top Sites in the search bar use the same source is not documented, so treat the list as a place where frequently visited site names may be visible on screen, for example during screen sharing. Disabling NewTabPageQuickLinksEnabled hides it.

**Security & identity**

- No change documented: the roadmap item describes no new data access, sign-in or permission.

**Autonomy & actions**

- No change documented: the list is something users act on themselves; the roadmap describes no action taken on a user's behalf.

**Change & support**

- Tiles pinned through NewTabPageManagedQuickLinks also appear in the search bar. Set as mandatory, the policy page says the tiles "can't be deleted by the user", which may prompt support questions if users expect to remove them.
- The same page says URL schemes other than HTTP and HTTPS, including edge:// and chrome://, aren't supported, and that previously stored quick links with invalid or unsupported URLs are removed. Check existing tile definitions before relying on them in the search bar.
- The NewTabPageQuickLinksEnabled description lists local user profiles, Microsoft account profiles and Active Directory profiles, but the same page marks Microsoft-account applicability as No; applicability to those profiles is unclear. For profiles signed in with Microsoft Entra ID (the page still calls it Azure Active Directory) it points to the M365 admin portal for the Enterprise new tab page.

## Cost and licensing

A licence for this feature is not yet published at the time of writing (December 2026). The roadmap item names none, the NewTabPageQuickLinksEnabled, NewTabPageManagedQuickLinks and SearchbarAllowed policy pages name none, and the Microsoft Edge for Business page states no licence for the browser experiences it describes.

No meter is documented for this feature. The cost the sources show is admin time: reviewing existing Edge policies and telling users what to expect.

## Scope

The roadmap item describes the feature as being for the Edge search bar on desktop. It lists the cloud as Worldwide (Standard Multi-Tenant), the platform as Web and the release phase as General Availability.

Both named policy pages list Windows and macOS as supported (NewTabPageManagedQuickLinks from version 79, NewTabPageQuickLinksEnabled from version 91) and Android and iOS as not supported. The SearchbarAllowed page lists Windows from version 117 and macOS as not supported. Microsoft has not stated which Edge version first shows top sites in the search bar, or how the rollout is staged. NewTabPageQuickLinksEnabled applies to local user profiles and Active Directory profiles; for Microsoft account profiles its description and its supported-features list disagree. For profiles signed in with Microsoft Entra ID it points to the M365 admin portal.

## Governance guidance

### Before rollout

- Check whether NewTabPageQuickLinksEnabled or NewTabPageManagedQuickLinks is already set in your Group Policy or registry baseline, because both are documented to affect Top Sites in the search bar.
- Decide whether users should see top sites in the search bar at all, and if not, plan to disable NewTabPageQuickLinksEnabled, which also hides quick links on the new tab page.
- Review any NewTabPageManagedQuickLinks tile list for edge:// or other unsupported URLs, which the policy page says aren't supported.
- Identify which users sign in with Microsoft Entra ID profiles, because the NewTabPageQuickLinksEnabled page sends those to the M365 admin portal.

### At rollout

- Test the policies on a pilot group on desktop Edge once the feature reaches your channel, and confirm that disabling NewTabPageQuickLinksEnabled hides the search bar list as the policy page says.
- Brief the help desk that mandatory NewTabPageManagedQuickLinks tiles cannot be deleted by users.
- Tell users, if the list is left on, that the roadmap says they can add, edit, remove or hide top sites.

### After rollout

- Recheck the Microsoft Learn policy pages and Message center for a page that describes the feature itself.
- Review support tickets for questions about missing or unremovable tiles and adjust NewTabPageManagedQuickLinks or the user guidance.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether quick links and Top Sites in the search bar are shown</strong><br><small>User</small><br><small class="controls__note">Disabling it hides quick links and Top Sites in the search bar. The description lists Microsoft account profiles, but the same page marks Microsoft-account applicability as No; applicability is unclear.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Startup, home page and new tab page › Allow quick links on the new tab page <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/newtabpagequicklinksenabled" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry: SOFTWARE\Policies\Microsoft\Edge, value NewTabPageQuickLinksEnabled (REG_DWORD); macOS preference key NewTabPageQuickLinksEnabled</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/newtabpagequicklinksenabled" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which managed tiles appear in quick links and Top Sites in the search bar</strong><br><small>User</small><br><small class="controls__note">Up to three tiles. Mandatory pins all tiles and users cannot delete them; recommended lets users edit and delete. Requires a browser restart.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Startup, home page and new tab page › Set new tab page quick links <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/newtabpagemanagedquicklinks" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry: SOFTWARE\Policies\Microsoft\Edge, value NewTabPageManagedQuickLinks (REG_SZ); macOS preference key NewTabPageManagedQuickLinks</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/newtabpagemanagedquicklinks" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the Edge search bar is available at all (existing control, not specific to top sites)</strong><br><small class="controls__note">Disabling it disables the whole search bar for all profiles, not only top sites. Windows 117 or later; macOS not supported. Requires a browser restart.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Enable the Search bar <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/searchbarallowed" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry: SOFTWARE\Policies\Microsoft\Edge, value SearchbarAllowed (REG_DWORD)</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/searchbarallowed" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Setting that governs only Top Sites in the search bar</strong><br><small class="controls__note">Not yet documented. Today the list is governed together with new tab page quick links, or by switching off the search bar.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The first two rows are the Edge policies that the roadmap item names and that their own policy pages tie to Top Sites in the search bar. NewTabPageQuickLinksEnabled hides the list together with new tab page quick links; NewTabPageManagedQuickLinks sets up to three tiles that also appear in it. Microsoft Learn documents no policy that governs only the search bar list at the time of writing (December 2026), and the policy pages describe no setting that stops individual users from hiding sites, which the roadmap says they can do.

NewTabPageQuickLinksEnabled can be mandatory but not recommended, and supports dynamic refresh. NewTabPageManagedQuickLinks can be either; as recommended, users can edit and delete pinned tiles, and it needs a browser restart. SearchbarAllowed switches off the whole search bar for all profiles on Windows, not only its top sites; use it only where the search bar itself is unwanted.

## Open questions

- Does top sites in the search bar appear by default on arrival, or must a user or administrator turn it on? Watch the roadmap item and Message center.
- Which Edge version and release channel first shows it, and is the rollout staged by tenant or by profile type?
- Does NewTabPageQuickLinksEnabled govern the search bar list for profiles signed in with Microsoft Entra ID, given that its page points those profiles to the M365 admin portal?
- Does NewTabPageHideDefaultTopSites, whose page mentions only the new tab page, also hide default top sites in the search bar?
- Is any licence or plan required? None is published at the time of writing.

<!-- rationale
risk: Low. It is a browser interface change on desktop, and existing Edge policies are documented to hide or fix Top Sites in the search bar, so little exposure is left if nobody configures them.
cost: Low. The only cost the sources show is admin time to review existing Edge policies; a licence for this feature is not yet published.
impact: Medium. Desktop Edge users who open the search bar would see a new list of sites they can add, edit, remove or hide, according to the roadmap; the rollout scope is not stated.
-->

<!-- verifier-findings (2026-12-03, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] What's changing / date: The target moved from January CY2027 since the previous version of the page. | Found: Searched: '"579193" "January" "February"'; inspected the supplied roadmap record and raw/**/579193*. Only the current February target was available; no Microsoft passage or historical record establishes the January target. | Fix: Remove '(moved from January CY2027 since the previous version of this page)' from What's changing. Retain the verified February CY2027 target.
-->
