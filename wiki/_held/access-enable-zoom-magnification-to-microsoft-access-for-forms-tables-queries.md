---
title: "Access: zoom slider for forms, tables and queries"
slug: "access-enable-zoom-magnification-to-microsoft-access-for-forms-tables-queries"
roadmapId: 489227
topic: "modern-work"
products: ["Access"]
summary: "Access desktop gains a zoom slider in the status bar and a Zoom menu on the ribbon for forms, tables and queries. Users choose whether to zoom; administrators have no switch to set, but should test VBA-heavy forms and brief the helpdesk."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft Learn lists Access among the apps in Microsoft 365 Apps, and a user must have a Microsoft 365 account and an assigned licence to use them. No licence, price or meter specific to zoom is published at the time of writing (December 2026)."
audiences: ["service-owner","m365-admin","change-adoption"]
tags: ["access","accessibility","microsoft-365-apps","user-experience"]
sources:
  - title: "Access: Enable zoom magnification to Microsoft Access for Forms, Tables, Queries"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=489227"
    kind: "roadmap"
  - title: "Zoom further in more Microsoft Access views"
    url: "https://techcommunity.microsoft.com/blog/accessblog/zoom-further-in-more-microsoft-access-views/4553273"
    kind: "blog"
  - title: "Fixes in Microsoft Access – Version 2607 (Build 16.0.20228.20110)"
    url: "https://techcommunity.microsoft.com/blog/accessblog/fixes-in-microsoft-access-%E2%80%93-version-2607-build-16-0-20228-20110/4544081"
    kind: "blog"
  - title: "Release Notes for Office Current Channel (Preview)"
    url: "https://learn.microsoft.com/officeupdates/current-channel-preview"
    kind: "learn"
  - title: "About Microsoft 365 Apps in the enterprise"
    url: "https://learn.microsoft.com/microsoft-365-apps/deploy/about-microsoft-365-apps"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
videos: []
related: ["access-zooming-for-continuous-forms-and-multiple-items-forms","access-rounded-corners-on-access-form-controls","access-cascading-combo-and-list-boxes-with-linkmasterfields-linkchildfields","cloud-policy"]
controls:
  - governs: "Admin policy to turn Access zoom on or off or set users' zoom level"
    scope: "tenant"
    ui: null
    api: null
    note: "A database designer can set a default zoom level for each database (Access Blog); that is a database setting, not an administrator policy."
confidence: "medium"
created: "2026-12-08"
updated: "2026-12-08"
roadmapModified: "2026-09-14T23:03:47"
changes:
  - date: "2026-12-08"
    note: "New briefing: zoom slider and Zoom menu for Access forms, tables and queries, with the zoom fixes in Version 2607 and the range difference between the roadmap and the Access Blog."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 47 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-08"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 47
  confirmed: 43
  unconfirmed: 3
  contradicted: 1
  attempts: 1
  hash: "137ecde914e8f28ac9ed9b27f7f0962d"
---

## What's changing

Microsoft Access on the desktop gets magnification for forms, tables and queries. The roadmap item states that Access will add a magnification slider in the lower right of the application, similar to the one in Word, PowerPoint and Excel, that it will be keyboard accessible, and that it will be available on the ribbon in forms, tables and queries.

Microsoft's Access Blog describes how users zoom: by choosing a percentage from the Zoom menu on the ribbon, dragging the zoom slider on the status bar, holding Ctrl and scrolling the mouse wheel, or pressing Ctrl+Alt+Plus or Ctrl+Alt+Minus, with Ctrl+Alt+0 returning to 100%, depending on the type of object. Microsoft's Version 2607 fix list names a Zoom split-button menu on the Home tab and a Zoom out button in the status bar. Database designers can also configure a default zoom level for a database, which the Access Blog mentions without giving its path.

**The range differs between sources.** The roadmap item gives 10% to 500%. The Access Blog post of 4 September 2026 says supported views can now be zoomed from 10% to 1000%, "expanding the previous range of 50% to 500%", and extends zoom to reports, pop-up forms and continuous forms; that later change has its own briefing at /features/access-zooming-for-continuous-forms-and-multiple-items-forms/.

The roadmap record lists the item as Launched, General Availability, for Desktop in the Worldwide (Standard Multi-Tenant) cloud, with a target of May CY2026. Microsoft Learn has no page for the feature itself at the time of writing (December 2026); the detail above comes from the Access Blog and Microsoft's release notes.

## Why it matters

This is an accessibility and comfort change: people who struggle to read dense datasheets or small form controls can enlarge them without a designer rebuilding the form. The slider arrives with the app and each user decides whether to zoom, so nothing changes on screen until someone uses it, and Microsoft Learn documents no administrator setting for it at the time of writing (December 2026).

The service-owner angle is support for custom databases. Zoom changes how forms built at a set size are displayed, and Microsoft's own fix lists show that zoomed forms exposed bugs in VBA mouse handling, tooltips and rich-text controls. Expect a few calls from users who zoomed by accident with Ctrl and the mouse wheel, and from owners of databases whose drag-and-drop code misbehaved on builds before the fix.

## Risk assessment

**Data exposure**
- No change: the roadmap item describes a magnification slider for viewing forms, tables and queries.

**Security & identity**
- No change: the roadmap item and the Access Blog describe a display setting, with no sign-in, connection or permission.

**Autonomy & actions**
- No change: zoom acts only when a user moves the slider, picks a Zoom menu option or uses a shortcut.

**Change & support**
- On a zoomed form, the X and Y coordinates passed to VBA mouse events such as MouseDown and MouseMove were wrong while a button was held, which broke drag-and-drop in custom apps. Microsoft's Version 2607 (Build 16.0.20228.20110) fix list says they now report correctly at all zoom levels.
- The same fix list corrected tooltips (ControlTipText) that did not scale or appear on zoomed forms, rich-text fields that did not scale in datasheet view, and repaint artefacts when VBA showed or hid controls. Databases on older builds may still show these.
- The Current Channel (Preview) notes for Version 2607 (July 03) record a fix for dragging items on zoomed forms that could position them incorrectly.
- Ctrl+mouse wheel zooms supported views, so users can change the zoom without meaning to; Ctrl+Alt+0 returns to 100%.

## Cost and licensing

**Licence.** Microsoft Learn's "About Microsoft 365 Apps in the enterprise" page lists Access among the apps in Microsoft 365 Apps and says that to use Microsoft 365 Apps a user must have a Microsoft 365 account and an assigned licence. Zoom is part of the Access desktop app, so it comes with that entitlement.

**Meter and caps.** Microsoft publishes no meter, price or separate licence for zoom in Access at the time of writing (December 2026). There is nothing to cap.

**Indirect costs.** Time for database owners to test custom forms at zoom levels other than 100%, and for the helpdesk to learn the reset shortcut.

## Scope

- **Users:** people who run Access desktop from Microsoft 365 Apps with an assigned licence.
- **Objects:** forms, tables and queries, per the roadmap item; the Access Blog later added reports in Report View, pop-up forms and continuous forms.
- **Platforms:** Desktop, per the roadmap record.
- **Clouds:** Worldwide (Standard Multi-Tenant), per the roadmap record.
- **Release:** Launched, General Availability, target May CY2026.
- **Roles:** database designers can set a database's default zoom level.
- **Prerequisites:** the VBA mouse-coordinate, tooltip and rich-text fixes are in Version 2607 (Build 16.0.20228.20110).

## Governance guidance

### Before rollout
- Test Access databases whose VBA uses MouseDown or MouseMove coordinates (for example drag-and-drop) on a form zoomed away from 100%, on Version 2607 (Build 16.0.20228.20110) or later.
- Test forms that rely on ControlTipText tooltips or rich-text controls at several zoom levels, since Microsoft fixed scaling faults in both.
- Brief the helpdesk that Ctrl+mouse wheel and Ctrl+Alt+Plus or Ctrl+Alt+Minus change the zoom, and that Ctrl+Alt+0 returns to 100%.

### At rollout
- Tell Access users who need larger text that the zoom slider is on the status bar and the Zoom menu is on the Home tab.
- Ask owners of shared databases whether they want to set a default zoom level for their database, and to test it before publishing.

### After rollout
- Route reports of misplaced controls or missing tooltips on zoomed forms to the database owner, and check the Access Blog's "Fixes in Microsoft Access" posts for a matching zoom fix before escalating.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Admin policy to turn Access zoom on or off or set users' zoom level</strong><br><small>Tenant</small><br><small class="controls__note">A database designer can set a default zoom level for each database (Access Blog); that is a database setting, not an administrator policy.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no administrator policy, admin centre setting or script that turns zoom in Access on or off or fixes a zoom level, at the time of writing (December 2026). Cloud Policy for Microsoft 365 Apps lets administrators pick policies by name on the **Configure Settings** page; no Access zoom policy is documented among them. The only zoom setting Microsoft mentions outside the user's own choice is a database's default zoom level, which a database designer configures; the Access Blog gives no path for it.

## Open questions

- Which Access version first shipped the zoom slider, and did it start at 10% (as the roadmap item says) or 50% (the "previous range" in the Access Blog)? Watch the Current Channel release notes.
- Will Microsoft add a Cloud Policy or Group Policy setting to fix or limit zoom in Access? Watch the policy list in the Microsoft 365 Apps admin center.
- Where is a database's default zoom level set, and does it override the zoom a user last chose? Watch the Access Blog and Access support articles.
- Do the zoom fixes in Version 2607 reach Semi-Annual Enterprise Channel builds, and when? Watch the Semi-Annual Enterprise Channel release notes.

<!-- rationale
risk: Low. Zoom changes how forms, tables and queries are displayed; documented side effects such as wrong VBA mouse coordinates on zoomed forms were fixed in Version 2607 (Build 16.0.20228.20110).
cost: Low. Access comes with Microsoft 365 Apps, which needs an assigned licence; nothing separate is published for zoom. The cost is time to test custom forms and brief users.
impact: Low. Access desktop users see a new slider and Zoom menu, and the view changes only when a user zooms; database designers with VBA mouse handling are the group most likely to notice.
-->

<!-- verifier-findings (2026-12-08, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Why it matters; Risk assessment: Autonomy & actions; rationale: impact / default: Nothing changes on screen until the individual user uses zoom, and zoom acts only through the user's slider, menu or shortcuts. | Found: Searched: 'Microsoft Access default database zoom level user zoom automatic forms zoom slider' and '"Access" "zoom" "default" "database" "magnification"'; opened the Access zoom blog. It lists user actions and a database default but does not guarantee unchanged views until personal interaction. | Fix: Remove 'so nothing changes on screen until someone uses it' from Why it matters. Replace the Autonomy & actions bullet with 'Users can change zoom through the slider, Zoom menu or shortcuts.' Remove 'and the view changes only when a user zooms' from the impact rationale. Keep defaultState user-opt-in.
- [unsupported, blocker] summary / absence: Administrators have no switch to set. | Found: Searched: 'Microsoft Access zoom magnification slider forms tables queries default zoom administrator policy Group Policy Cloud Policy PowerShell SetOption'; opened Cloud Policy overview and the Access zoom blog. No passage states that an administrator switch cannot exist. | Fix: Replace 'administrators have no switch to set' with 'no tenant administrator switch is documented at the time of writing (December 2026)'.
- [unsupported, blocker] Cost and licensing: Meter and caps / cost: There is nothing to cap. | Found: Searched: 'Microsoft Access zoom magnification license pricing meter separate licence' and '"Access" "zoom" "magnification" "price"'; opened About Microsoft 365 Apps and both Access Blog posts. No passage establishes an affirmative absence of consumption or spending. | Fix: Remove 'There is nothing to cap.' Keep the preceding, narrower statement that Microsoft publishes no zoom-specific meter, price or separate licence at the time of writing.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [contradicted, minor] Governance guidance: At rollout; Governance controls / consistency: Every control the governance checklist asks readers to consider appears in the controls table. | Found: Checklist: 'Ask owners of shared databases whether they want to set a default zoom level for their database'. Table: 'Admin policy to turn Access zoom on or off or set users' zoom level', with the database default mentioned only in its note. | Fix: Remove the At rollout bullet beginning 'Ask owners of shared databases whether they want to set a default zoom level'. It asks readers to consider a database-level control with no corresponding table row. Do not add a row with an unverified path.
-->
