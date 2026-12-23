---
kind: "concept"
title: "Targeted release: who gets Microsoft 365 service updates early, and what replaces it in January 2027?"
slug: "targeted-release"
summary: "Targeted release is the Microsoft 365 release option that gives selected users or a whole organisation service updates before broad rollout. Microsoft is retiring it in January 2027 in favour of Frontier, Standard release and Deferred release."
created: "2026-12-11"
updated: "2026-12-19"
version: 2
tags: ["targeted-release","m365-admin-center","admin-controls","adoption","teams","sharepoint","onedrive","outlook"]
covers: []
sources:
  - title: "Set up the Standard or Targeted release options for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/release-options-in-office-365"
    kind: "learn"
  - title: "Plan for the retirement of Targeted release in Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/targeted-release-retirement"
    kind: "learn"
  - title: "Configure Standard and Deferred release options for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/configure-release-options"
    kind: "learn"
  - title: "Frequently asked questions about modern release options for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/release-options-faq"
    kind: "learn"
  - title: "Get started with the Microsoft Frontier Program"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/get-started-frontier"
    kind: "learn"
related: ["frontier-program","thumbnail-view-for-pdfs-is-available-in-onedrive-and-sharepoint-on-the-web","m365-updates-to-the-m365-app","microsoft-teams-context-preservation-in-teams"]
controls:
  - governs: "Organisation's release option: Standard release, Targeted release for everyone or Targeted release for selected users"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Org settings > Organization profile > Release preferences > Targeted release for everyone"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/release-options-in-office-365"
    api: null
    note: "Changes closed for commercial clouds in November 2026; government clouds can change until retirement in January 2027. Office Apps Admin, Security Admin or AI Admin."
  - governs: "Which users receive Targeted release updates early"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Org settings > Organization profile > Release preferences > Targeted release for selected users > Select users"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/release-options-in-office-365"
    api: null
    note: "Upload users adds users in bulk. Same November 2026 freeze for commercial clouds."
  - governs: "General availability timing: Standard release or Deferred release, with user and security group exceptions"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Org settings > Organization profile > Release preferences > Deferred release"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/configure-release-options"
    api: null
    note: "Unified release preferences experience, rolling out from mid-November 2026. Up to 10,000 exceptions. Deferred release not currently available in government clouds."
  - governs: "General availability timing where the unified release preferences experience has not yet arrived"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Settings > View all > Copilot Release preferences: General availability"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/targeted-release-retirement"
    api: null
    note: "Retired for commercial clouds when the unified release preferences experience becomes available."
  - governs: "Which users receive pre-release features through Frontier"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Settings > View all > Copilot Frontier > Turn on Frontier"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/targeted-release-retirement"
    api: null
    note: "Assign to All users or Specific users and groups. Explained on the Frontier program concept page. Not currently available in government clouds."
confidence: "high"
dependents: 6
changes:
  - date: "2026-12-11"
    note: "New concept page: how Targeted release works, its retirement in January 2027 and the Standard release, Deferred release and Frontier settings that replace it."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 68 statements not yet confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 76 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-19"
    note: "Corrected: the Copilot fallback path for general availability preferences now links the retirement page that gives it; reworded the pilot and Message center statements to match Microsoft's text; completed the Frontier path and added the Frontier source."
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 75 statements confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 82 statements contradicted, 1 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-23"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 82
  confirmed: 77
  unconfirmed: 1
  contradicted: 4
  attempts: 1
  hash: "33d7e8f89f22444300fe7e03f302f1c7"
---

## What it is

Targeted release is a Microsoft 365 release option that lets an organisation receive service updates early, either for the entire organisation or for users an administrator selects. Its counterpart, Standard release, is the default: users receive updates when they are released broadly to all customers. Microsoft is retiring Targeted release in January 2027 and moving to an audience-based model of Frontier, Standard release and Deferred release.

### Where it applies

The release options apply to New Outlook for Windows, Outlook on the web, OneDrive, SharePoint Online, Office for the web, Microsoft Teams and the Microsoft 365 admin center. They do not govern Microsoft 365 Apps, which are managed through update channels. Microsoft describes them as best-effort ways to release changes that "can't be guaranteed at all times or for all updates". For the Office 365 GCC, GCC High and DoD plans, the same page lists new Outlook, OneDrive, SharePoint in Microsoft 365, Microsoft 365 for web, the Microsoft 365 admin center and some components of Exchange Online.

### The three settings

| Setting | Who gets updates early |
|---|---|
| Standard release (default) | Nobody: updates arrive at broad release |
| Targeted release for everyone | Every user in the organisation |
| Targeted release for selected users | Only the users an administrator adds |

A change of setting can take up to 24 hours to take effect.

### What replaces it

On Microsoft's schedule, in November 2026 administrators in commercial clouds can no longer add users to, remove users from or modify Targeted release enrolment; they can still view existing Targeted release users. Government clouds can change assignments until retirement. In January 2027 Targeted release is retired and its assignments are no longer used for feature delivery. Users then follow their Standard release or Deferred release preference. Deferred release delays deferred-eligible major updates for approximately 30 days after rollout to Standard release begins. Pre-release access belongs to the [Frontier program](/concepts/frontier-program/). In GCC, GCC High and DoD, Standard release remains the supported option, and Deferred release and Frontier are not currently available there.

## Why it matters

Targeted release lets organisations pilot Microsoft 365 service changes. Microsoft's guidance is to keep most users in Standard release and assign IT pros and power users to Targeted release, and to opt the help desk in, so that they can test, write user guidance and prepare support before worldwide release. Briefings such as [PDF thumbnails in OneDrive and SharePoint](/features/thumbnail-view-for-pdfs-is-available-in-onedrive-and-sharepoint-on-the-web/) point to it where a change has no switch of its own.

In commercial tenants that pilot group is now fixed and stops working in January 2027. Microsoft won't automatically change release preference settings, and users enrolled in Targeted release default to Standard release if no other preference is configured. Expect the pilot group to lose its head start unless the tenant is rebuilt in the new model: Microsoft recommends Deferred release for the organisation, with validation, support or pilot users assigned to Standard release.

## Cost and licensing

Microsoft's release options pages publish no licence requirement, price or meter for Targeted release, Standard release or Deferred release. The cost is the time of the administrators, pilot users and help desk staff who test changes early. For organisations with more than 300 users that want Targeted release for the entire organisation, Microsoft recommends a test subscription and says to reach out to your Microsoft contact for information; no price for one is published on that page. Frontier has its own terms: see [Microsoft Frontier program](/concepts/frontier-program/).

## Risks and limits

- **Per-organisation features skip selected users.** Some features roll out to the whole organisation at once, so with Targeted release for selected users the organisation does not receive them early. Only Targeted release for everyone or a test organisation shows every feature.
- **Opting out removes features.** Switching from Targeted release back to Standard release can remove features that have not yet reached Standard release.
- **No guaranteed timeline.** Microsoft gives no guarantee on the exact timeline of a release, and large or complex updates may take longer.
- **Microsoft 365 Apps are outside it.** Desktop Office app timing is set by update channels, which the retirement does not affect.
- **Commercial enrolment is fixed.** Since November 2026 a new help desk member or pilot user cannot be added to Targeted release in a commercial tenant; use Standard release and Deferred release assignments instead.
- **Deferred release is not a like-for-like replacement.** It delays only features tagged in Message center as both Major update and Deferred feature, and tenant-level changes might apply to all users at once regardless of audience assignment.
- **Exception limit.** Standard release and Deferred release exceptions are capped at 10,000 users, counting each member of an assigned security group; adding members to an assigned group beyond the limit produces an error.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Organisation's release option: Standard release, Targeted release for everyone or Targeted release for selected users</strong><br><small>Tenant</small><br><small class="controls__note">Changes closed for commercial clouds in November 2026; government clouds can change until retirement in January 2027. Office Apps Admin, Security Admin or AI Admin.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Org settings › Organization profile › Release preferences › Targeted release for everyone <a href="https://learn.microsoft.com/microsoft-365/admin/manage/release-options-in-office-365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users receive Targeted release updates early</strong><br><small>User</small><br><small class="controls__note">Upload users adds users in bulk. Same November 2026 freeze for commercial clouds.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Org settings › Organization profile › Release preferences › Targeted release for selected users › Select users <a href="https://learn.microsoft.com/microsoft-365/admin/manage/release-options-in-office-365" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>General availability timing: Standard release or Deferred release, with user and security group exceptions</strong><br><small>Tenant</small><br><small class="controls__note">Unified release preferences experience, rolling out from mid-November 2026. Up to 10,000 exceptions. Deferred release not currently available in government clouds.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Org settings › Organization profile › Release preferences › Deferred release <a href="https://learn.microsoft.com/microsoft-365/admin/manage/configure-release-options" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>General availability timing where the unified release preferences experience has not yet arrived</strong><br><small>Tenant</small><br><small class="controls__note">Retired for commercial clouds when the unified release preferences experience becomes available.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Settings › View all › Copilot Release preferences: General availability <a href="https://learn.microsoft.com/microsoft-365/admin/manage/targeted-release-retirement" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users receive pre-release features through Frontier</strong><br><small>User</small><br><small class="controls__note">Assign to All users or Specific users and groups. Explained on the Frontier program concept page. Not currently available in government clouds.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Settings › View all › Copilot Frontier › Turn on Frontier <a href="https://learn.microsoft.com/microsoft-365/admin/manage/targeted-release-retirement" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- **Roles.** Office Apps Admin, Security Admin or AI Admin can configure Targeted, Standard and Deferred release. Microsoft recommends roles with the fewest permissions and limiting Global Administrator to emergencies.
- **No automation.** Microsoft Learn documents no PowerShell, Microsoft Graph or other API for Microsoft 365 release preferences at the time of writing (December 2026).
- **Timing, not switches.** Release preferences decide when a feature arrives, not whether it is on. Microsoft says Deferred release works alongside existing admin controls and feature-level settings, and individual features cannot be deferred.
- **Watching it.** Message center tags features that are part of Targeted release, Standard, Deferred and Frontier releases accordingly, and deferred-eligible features carry the Major update and Deferred feature tags.

## What to check

- Open Release preferences and record whether Targeted release is set for everyone or for selected users, and who is on the list.
- Choose the organisation's general availability default, Standard release or Deferred release, before January 2027.
- Assign help desk, validation and pilot users to Standard release if the organisation is set to Deferred release.
- Confirm whether the unified release preferences experience has reached the tenant, and use the Copilot settings path if not.
- Review Frontier enrolment for users who need pre-release features.
- Update runbooks and change processes that refer to Targeted release.

## Open questions

- Will Microsoft publish a Graph or PowerShell interface for release preferences?
- When will Deferred release and Frontier reach GCC, GCC High and DoD, which keep only Standard release after retirement?
- Will the existing Targeted release user list stay visible in the admin centre after January 2027?

<!-- verifier-findings (2026-12-23, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] title; summary; What it is; What replaces it; controls[0].note / date: Targeted release retires in January 2027 without a government-cloud exception. | Found: Microsoft is retiring Targeted release for Microsoft 365 services in January 2027 for commercial clouds and February 2027 for government clouds. | Fix: Qualify the title's January 2027 reference with 'in commercial clouds'. In the summary, What it is and What replaces it, state: 'Targeted release retires in January 2027 for commercial clouds and February 2027 for government clouds.' Limit January assignment-delivery statements to commercial clouds. Correct controls[0].note and its rendered counterpart to give February 2027 as government retirement. | Source: https://learn.microsoft.com/microsoft-365/admin/manage/targeted-release-retirement
- [contradicted, blocker] controls[0].note; What replaces it; Governance controls: first row note / date: Government clouds can change Targeted release assignments until retirement. | Found: This enrollment restriction takes effect in government clouds in January 2027. | Fix: Replace 'government clouds can change until retirement in January 2027' in controls[0].note and its rendered note with 'government-cloud enrollment changes close in January 2027, before retirement in February 2027'. Replace the matching What replaces it sentence with 'Government-cloud enrollment changes close in January 2027.' The explicit key-date table and restriction notice qualify the older 'Until retirement' wording still present in the release-options setup section. | Source: https://learn.microsoft.com/microsoft-365/admin/manage/targeted-release-retirement
- [unsupported, blocker] controls[3].note; Governance controls: fourth row note / availability: The older general-availability Copilot release-preferences experience is retired in commercial clouds when the unified experience becomes available. | Found: Searched: '"Copilot Release preferences" "retired" "unified"' and '"Copilot Release preferences: General availability" "retire"'; read targeted-release-retirement, configure-release-options, release-options-faq and get-started-frontier; no GA-experience retirement statement found. | Fix: Remove 'Retired for commercial clouds when the unified release preferences experience becomes available.' from controls[3].note and its rendered counterpart. The retirement page still documents the older path but no longer states that this experience retires when the unified experience becomes available.
- [contradicted, blocker] Open questions: government clouds / availability: GCC, GCC High and DoD keep only Standard release after Targeted release retirement. | Found: For customers in GCC, GCC High, and DoD environments, Standard release and Deferred release are the supported release options following the retirement of Targeted release. | Fix: Remove 'which keep only Standard release after retirement' from Open questions. In What replaces it, clarify the future state with: 'In GCC, GCC High and DoD, Standard release and Deferred release are supported after Targeted release retires in February 2027; Frontier is not currently available there.' | Source: https://learn.microsoft.com/microsoft-365/admin/manage/targeted-release-retirement
- [contradicted, blocker] Open questions: Deferred release government availability / absence: The date when Deferred release reaches government clouds is still unpublished. | Found: In February 2027, release preferences for Standard release and Deferred release can be managed by admins of goverment clouds through a similar unified release preferences experience. | Fix: Replace the combined government-cloud availability question with 'When will Frontier reach GCC, GCC High and DoD?' Deferred release government-cloud management is documented for February 2027 at https://learn.microsoft.com/microsoft-365/admin/manage/configure-release-options. | Source: https://learn.microsoft.com/microsoft-365/admin/manage/configure-release-options
-->
