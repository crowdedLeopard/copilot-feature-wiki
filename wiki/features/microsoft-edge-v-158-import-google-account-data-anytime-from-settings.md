---
title: "Microsoft Edge: import Google account data from Settings at any time"
slug: "microsoft-edge-v-158-import-google-account-data-anytime-from-settings"
roadmapId: 568365
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "Edge 158 on Windows adds one Settings entry for importing passwords, bookmarks, history and autofill data from a Google account or Chrome at any time. It is rolling out now; test whether your Edge import policies stop the Google account route."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "November CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "act-now"
licensing:
  model: "unknown"
  notes: "Not yet published. Neither the roadmap item nor the Edge 158 Stable release notes names a licence for importing Google account data, and no meter is documented for it."
audiences: ["m365-admin","security","end-user"]
tags: ["microsoft-edge","password-manager","google-workspace","group-policy","migration"]
sources:
  - title: "Microsoft Edge release notes for Stable and Extended Stable Channels"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-stable-channel"
    kind: "learn"
  - title: "Archived release notes for Microsoft Edge Stable Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-archive-stable-channel"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 568365"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=568365"
    kind: "roadmap"
  - title: "Whether users can import saved passwords from another browser (Group Policy (Administrative Templates))"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/importsavedpasswords"
    kind: "learn"
  - title: "Whether users can import favorites from another browser (Group Policy (Administrative Templates))"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/importfavorites"
    kind: "learn"
  - title: "Whether users can import browsing history from another browser (Group Policy (Administrative Templates))"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/importhistory"
    kind: "learn"
  - title: "Whether users can import autofill form data from another browser (Group Policy (Administrative Templates))"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/importautofillformdata"
    kind: "learn"
  - title: "Whether the first-run experience offers or performs an import (Group Policy (Administrative Templates))"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/autoimportatfirstrun"
    kind: "learn"
  - title: "Which accounts can access Google tools from Edge (Group Policy (Administrative Templates))"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/alloweddomainsforapps"
    kind: "learn"
videos: []
related: ["microsoft-edge-v-154-sign-in-to-edge-with-a-google-account","microsoft-edge-select-password-from-the-context-menu","microsoft-edge-v-156-enhanced-autofill","microsoft-edge-v-151-passkey-sync-for-enterprise-users"]
controls:
  - governs: "Separate switch for importing data from a Google account in Edge Settings"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no Edge policy that names a Google account as an import source at the time of writing (December 2026)."
  - governs: "Whether users can import saved passwords from another browser"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Allow importing of saved passwords"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/importsavedpasswords"
    api:
      kind: "other"
      call: "Registry value ImportSavedPasswords (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/importsavedpasswords"
    note: "Page lists Internet Explorer, Google Chrome and Mozilla Firefox as sources; a Google account is not listed. Not applied to profiles signed in with a Microsoft account."
  - governs: "Whether users can import favorites from another browser"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Allow importing of favorites"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/importfavorites"
    api:
      kind: "other"
      call: "Registry value ImportFavorites (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/importfavorites"
    note: "Page lists browser sources only; a Google account is not listed."
  - governs: "Whether users can import browsing history from another browser"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Allow importing of browsing history"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/importhistory"
    api:
      kind: "other"
      call: "Registry value ImportHistory (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/importhistory"
    note: "Page lists browser sources only; a Google account is not listed."
  - governs: "Whether users can import autofill form data from another browser"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Allow importing of autofill form data"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/importautofillformdata"
    api:
      kind: "other"
      call: "Registry value ImportAutofillFormData (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/importautofillformdata"
    note: "Page lists Google Chrome and Mozilla Firefox as sources; a Google account is not listed."
  - governs: "Whether the first-run experience offers or performs an import"
    scope: "tenant"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Automatically import another browser's data and settings at first run"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/autoimportatfirstrun"
    api:
      kind: "other"
      call: "Registry value AutoImportAtFirstRun (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge, DisabledAutoImport (4)"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/autoimportatfirstrun"
    note: "Covers first run only, not the Settings entry this change adds. Requires a browser restart."
  - governs: "Which accounts can access Google tools from Edge"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Define domains allowed to access Google Workspace"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/alloweddomainsforapps"
    api:
      kind: "other"
      call: "Registry value AllowedDomainsForApps (REG_SZ) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/alloweddomainsforapps"
    note: "Existing control; add consumer_accounts to allow gmail or googlemail accounts. Not documented as governing the sign-in this import uses."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-04"
roadmapModified: "2026-11-20T23:20:27"
changes:
  - date: "2026-12-04"
    note: "New briefing: Edge 158 Settings import from a Google account, with the existing Edge import policies and what they are documented to cover."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 60 statements not yet confirmed"
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 58 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 66 statements not yet confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 75 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 90 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 75 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 75
  confirmed: 73
  unconfirmed: 2
  contradicted: 0
  attempts: 0
  hash: "484f56d3e8621bf4b38080ed4b8344f3"
---

## What's changing

Microsoft Edge adds an entry in Settings from which users can import data from their Google account (passwords, bookmarks, history and autofill data) at any time after setup. Microsoft's Edge Stable release notes for version 158 say that previously users could only import this data from a Google account during the first-run experience, and that the update unifies Google Chrome and Google account imports into a single entry point in Settings.

The release notes describe this as something Edge "now lets users" do, so each user decides whether to start an import. Microsoft Learn documents no Edge policy that names a Google account as an import source at the time of writing (December 2026). The existing import policies are documented as managing import from other browsers, Google Chrome among them (see Governance controls).

The roadmap item is Launched, with a target of November CY2026, General Availability, for Worldwide (Standard Multi-Tenant), with Web as the listed platform. The Stable channel release notes list the feature in version 158.0.4370.33 (November 19, 2026), say it is available for Windows devices, and call it a controlled feature rollout, so it may not yet appear on every device.

## Why it matters

This gives users a self-service route, at any time, to bring the contents of a Google account, saved passwords included, into an Edge profile on a work device. Where staff keep personal Google accounts, expect personal passwords and browsing history to arrive in Edge profiles the organisation manages. Organisations that already disable the Edge import policies to stop imports from Chrome should not assume those settings stop this route: the policy pages list browsers, not Google accounts, as the sources they manage.

If nobody acts, users reached by the rollout can start an import from Settings whenever they choose. Whether that matters depends on whether the organisation allows personal Google accounts and personal passwords in Edge on work devices.

## Risk assessment

**Data exposure**
- Imported passwords, bookmarks, history and autofill data come from whichever Google account the user signs in with, which may be personal. Microsoft has not described where data imported from a Google account is stored or whether it then syncs with the Edge profile's account; see Open questions.

**Security & identity**
- Saved passwords from a Google account join the Edge password manager of the profile they are imported into, mixing personal and work credentials if the profile is a work profile. **Allow importing of saved passwords** is documented for browser sources only.
- **Define domains allowed to access Google Workspace** (AllowedDomainsForApps) limits which accounts can access Google tools from Edge, but Microsoft has not documented whether it governs the Google sign-in this import uses.

**Autonomy & actions**
- No change: the release notes describe an import the user starts from Settings, and describe no automatic import from a Google account.

**Change & support**
- Users who skipped import at first run can now do it later, so expect help-desk questions about imported data, and about why a disabled import policy appears not to stop the Google account option if testing shows it does not.

## Cost and licensing

Neither the roadmap item nor the Edge 158 Stable release notes names a licence for this feature, and Microsoft Learn publishes no licensing statement specific to it at the time of writing (December 2026). No meter or charge is documented for it.

The known cost is admin time: checking the Edge import policies in the device baseline, testing whether they affect the Google account route on Windows, and answering user questions about imported data.

## Scope

- **Users and devices:** Edge users on Windows; the release notes say "Available for Windows devices", while the roadmap item lists Web as the platform.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists.
- **Rollout:** Edge Stable 158.0.4370.33 (November 19, 2026), as a controlled feature rollout.
- **Policies:** the import policies and AllowedDomainsForApps are Group Policy settings in MSEdge.admx, also set through the registry. Their pages mark the four import policies and AllowedDomainsForApps as not applying to a profile signed in with a Microsoft account; AutoImportAtFirstRun is marked as applying to one.

## Governance guidance

### Before rollout
- Decide, with the security team, whether users may bring Google account data, saved passwords in particular, into Edge profiles on work devices.
- Check the current values of **Allow importing of saved passwords**, **Allow importing of favorites**, **Allow importing of browsing history** and **Allow importing of autofill form data** in the Edge Group Policy or registry baseline.
- Set **Define domains allowed to access Google Workspace** if the organisation already restricts Google sign-in to its own domains, bearing in mind that its effect on this import flow is not documented.

### At rollout
- Test on a Windows device running Edge 158, with the import policies disabled, whether the Settings entry still offers import from a Google account and whether passwords come across.
- Tell users what the organisation allows them to import into work profiles, and where personal data should stay.

### After rollout
- Watch the Edge release notes' policy updates and the import policy pages for a setting that names a Google account as a source.
- Repeat the test after each Edge Stable release while the controlled feature rollout continues.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Separate switch for importing data from a Google account in Edge Settings</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no Edge policy that names a Google account as an import source at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users can import saved passwords from another browser</strong><br><small>User</small><br><small class="controls__note">Page lists Internet Explorer, Google Chrome and Mozilla Firefox as sources; a Google account is not listed. Not applied to profiles signed in with a Microsoft account.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Allow importing of saved passwords <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/importsavedpasswords" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value ImportSavedPasswords (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/importsavedpasswords" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can import favorites from another browser</strong><br><small>User</small><br><small class="controls__note">Page lists browser sources only; a Google account is not listed.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Allow importing of favorites <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/importfavorites" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value ImportFavorites (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/importfavorites" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can import browsing history from another browser</strong><br><small>User</small><br><small class="controls__note">Page lists browser sources only; a Google account is not listed.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Allow importing of browsing history <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/importhistory" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value ImportHistory (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/importhistory" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can import autofill form data from another browser</strong><br><small>User</small><br><small class="controls__note">Page lists Google Chrome and Mozilla Firefox as sources; a Google account is not listed.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Allow importing of autofill form data <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/importautofillformdata" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value ImportAutofillFormData (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/importautofillformdata" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether the first-run experience offers or performs an import</strong><br><small>Tenant</small><br><small class="controls__note">Covers first run only, not the Settings entry this change adds. Requires a browser restart.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Automatically import another browser's data and settings at first run <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/autoimportatfirstrun" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value AutoImportAtFirstRun (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge, DisabledAutoImport (4)</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/autoimportatfirstrun" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which accounts can access Google tools from Edge</strong><br><small>User</small><br><small class="controls__note">Existing control; add consumer_accounts to allow gmail or googlemail accounts. Not documented as governing the sign-in this import uses.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Define domains allowed to access Google Workspace <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/alloweddomainsforapps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value AllowedDomainsForApps (REG_SZ) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/alloweddomainsforapps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The four import policies can be set as mandatory or as recommended. Each page says that when the policy is disabled the data type isn't imported at first run and users can't import it manually. Each page's note lists the browsers it manages (Internet Explorer, Google Chrome, Mozilla Firefox and, for favorites and history, Apple Safari), with Google Chrome listed on Windows 7, 8 and 10 and on macOS. None names a Google account as a source, so treat them as covering the Chrome half of the unified entry point and test the Google account half.

AutoImportAtFirstRun set to DisabledAutoImport skips the import section of the first-run experience. The Edge 104 release notes named it as a way to turn off Google account import during first run; that is the earlier route, not the new Settings entry.

AllowedDomainsForApps appends a header to requests to google.com domains and restricts access to Google tools to accounts from the listed domains. Its page does not mention browser data import.

## Open questions

- Do the four import policies, when disabled, also stop import from a Google account through the new Settings entry? Watch the policy pages and the Edge release notes.
- Will Microsoft add an Edge policy that controls import from a Google account specifically? Watch the Policy Updates section of the Edge Stable release notes.
- Where is data imported from a Google account stored, and does it sync to the work account when Edge sync is on? Watch the Edge privacy documentation.
- Does AllowedDomainsForApps restrict which Google accounts can be used to sign in for this import?
- Will the Settings entry reach macOS, given that the release notes say Windows and the roadmap lists Web?

<!-- rationale
risk: Medium. Users can bring saved passwords and history from any Google account into Edge on work devices whenever they choose, and the Edge import policies name browsers, not a Google account, as the sources they manage.
cost: Low. Neither the roadmap item nor the Edge 158 release notes names a licence or meter for this feature; licensing is not yet published, and the known cost is admin time to test the import policies.
impact: Medium. Windows users see a new import entry in Edge Settings as the controlled rollout reaches them; it matters to those who keep data in a Google account or in Chrome.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters / behaviour: This Google account import puts data into an Edge profile managed by the organisation. | Found: Searched: Microsoft Edge Google account import data stored sync work profile password manager privacy. Read Stable 158/104 notes, Edge for Business FAQ and privacy Import browser data, Profiles and Sync; none establishes a managed work profile as this route's destination. | Fix: Replace 'into an Edge profile on a work device' with 'into Edge on a work device'. Replace 'Where staff keep personal Google accounts, expect personal passwords and browsing history to arrive in Edge profiles the organisation manages.' with 'Where staff keep personal Google accounts, test whether imported personal passwords and browsing history enter managed work profiles.'
- [unsupported, major] Risk assessment: Security & identity / behaviour: Passwords imported from a Google account join the destination profile's Edge password manager, mixing personal and work credentials in a work profile. | Found: Searched: Google account import password manager Edge; Google account import data stored sync work profile password manager privacy. Read Stable 158/104 notes, privacy Microsoft Password Manager and Profiles excerpts, and Edge for Business FAQ; no route-specific destination was established. | Fix: Replace the first Security & identity sentence with 'The release notes say users can import saved passwords from a Google account; confirm the destination profile and password-manager storage during testing.'
-->
