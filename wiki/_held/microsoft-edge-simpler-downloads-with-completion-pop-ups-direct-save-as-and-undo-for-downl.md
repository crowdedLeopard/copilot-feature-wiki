---
title: "Microsoft Edge: download completion pop-up, direct Save As dialog and Undo for removed downloads"
slug: "microsoft-edge-simpler-downloads-with-completion-pop-ups-direct-save-as-and-undo-for-downl"
roadmapId: 582961
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "Edge on Windows and macOS plans to open Save As directly when users are asked where to save files, add a pop-up when downloads finish and let users undo removing a download. Admins mainly need to tell users and the helpdesk."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Mac"]
targetDate: "January CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "unknown"
  notes: "Microsoft has not published licensing for this change. The Microsoft Edge for Business page names no licence requirement, and the roadmap item names none."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["microsoft-edge","group-policy","user-experience","macos"]
sources:
  - title: "Microsoft 365 Roadmap 582961"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582961"
    kind: "roadmap"
  - title: "PromptForDownloadLocation"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/promptfordownloadlocation"
    kind: "learn"
  - title: "AllowDeletingBrowserHistory"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/allowdeletingbrowserhistory"
    kind: "learn"
  - title: "DownloadRestrictions"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/downloadrestrictions"
    kind: "learn"
  - title: "Microsoft Edge - Policies"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies"
    kind: "learn"
  - title: "Microsoft Edge for Business"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-for-business"
    kind: "learn"
  - title: "Troubleshoot download failures"
    url: "https://learn.microsoft.com/troubleshoot/microsoft-edge/development/download-failures"
    kind: "learn"
videos: []
related: ["microsoft-edge-intune-mam-protected-downloads","group-policy","microsoft-edge-user-education-for-clearing-browsing-data-on-exit-with-policy-control"]
controls:
  - governs: "Whether users are asked where to save each file before downloading"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Ask where to save downloaded files"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/promptfordownloadlocation"
    api:
      kind: "other"
      call: "Registry value PromptForDownloadLocation (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/promptfordownloadlocation"
    note: "Existing policy, Windows and macOS 77 or later. Not stated to be the setting that triggers the new direct Save As dialog."
  - governs: "Admin setting for the download start and completion pop-ups"
    scope: "tenant"
    ui: null
    api: null
    note: "The roadmap item describes both pop-ups as user settings in Settings > Downloads."
  - governs: "Whether users can delete browsing and download history"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Enable deleting browser and download history"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/allowdeletingbrowserhistory"
    api:
      kind: "other"
      call: "Registry value AllowDeletingBrowserHistory (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/allowdeletingbrowserhistory"
    note: "Existing policy. Disabling it also disables history sync and open tab sync. Not stated how it interacts with Undo in the downloads list."
  - governs: "Which downloads Edge blocks without letting users override"
    scope: "user"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Allow download restrictions"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/downloadrestrictions"
    api:
      kind: "other"
      call: "Registry value DownloadRestrictions (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/downloadrestrictions"
    note: "Existing policy; the roadmap item states existing download policies continue to apply."
confidence: "medium"
created: "2026-12-30"
updated: "2026-12-30"
roadmapModified: "2026-12-29T23:57:24"
changes:
  - date: "2026-12-30"
    note: "New briefing on the planned Edge downloads changes, with the existing download policies that still apply and the missing pop-up policy."
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 50 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 50
  confirmed: 49
  unconfirmed: 1
  contradicted: 0
  attempts: 1
  hash: "b3fc8b1671cde575290865026929a7a6"
---

## What's changing

Microsoft plans three changes to the downloads experience in Microsoft Edge on Windows and macOS. Microsoft Learn does not describe this change yet, so what follows about its behaviour is the roadmap's description.

**Direct Save As.** When "Ask where to save each file before downloading" is turned on, Edge will open the system Save As dialog straight away, instead of first asking the user whether to Open, Save as or Save.

**Completion pop-up.** Edge can already show a pop-up when a download starts. The update adds a pop-up that briefly opens the Downloads menu when downloads finish. The start pop-up stays, and users can turn either pop-up on or off independently in Settings > Downloads. **Undo.** Users will be able to undo removing an item from the downloads list. The roadmap item states that existing download policies continue to apply.

The roadmap item is In development, targeted for January CY2027, for General Availability in the Worldwide (Standard Multi-Tenant) cloud, on Desktop and Mac. Microsoft has not stated whether the completion pop-up is on or off by default.

## Why it matters

This is a user-facing change to a flow people use every day, not a change to what Edge allows. Users who are asked where to save files lose the intermediate Open, Save as or Save choice and go straight to the system dialog, so any internal guide or helpdesk script that describes that choice will be out of date. Microsoft has not stated what happens on arrival for the completion pop-up; no source says users must opt in to any of the three changes.

The Undo option matters where an organisation relies on download history. Edge already has a policy that stops users deleting browsing and download history; Microsoft has not said whether removing an item from the downloads list is treated as deleting download history for that policy, so organisations that disable deletion should test the new Undo behaviour before relying on it.

## Risk assessment

**Data exposure**
- No change described: the roadmap item describes no new data that Edge reads or sends.

**Security & identity**
- The completion pop-up opens the Downloads menu, where finished files are listed. Which files can be downloaded at all is still decided by download policies such as **Allow download restrictions** (DownloadRestrictions), which the roadmap says continue to apply.

**Autonomy & actions**
- No change described: the roadmap item covers a prompt, a pop-up and an Undo option, and no new action Edge takes on its own.

**Change & support**
- Users who expect the Open, Save as or Save prompt will see the system Save As dialog instead, which may generate helpdesk calls about where the Open option went.
- An extra pop-up on completion may be seen as noise; users can turn it off in Settings > Downloads, and Microsoft Learn documents no Edge policy for it at the time of writing (December 2026).

## Cost and licensing

Microsoft has not published licensing for this change. The [Microsoft Edge for Business](https://learn.microsoft.com/deployedge/microsoft-edge-for-business) page names no licence requirement, and the roadmap item does not mention licensing. No meter is described for this change in the roadmap item.

The indirect cost is admin and support time: updating download instructions, screenshots and helpdesk scripts for the new Save As flow and the completion pop-up.

## Scope

- **Platforms:** Microsoft Edge on Windows and macOS (roadmap platforms: Desktop and Mac).
- **Cloud:** Worldwide (Standard Multi-Tenant), as the roadmap item lists it.
- **Users:** the Save As change affects users who have "Ask where to save each file before downloading" turned on; the completion pop-up and Undo apply to the downloads experience generally.
- **Rollout:** In development, targeted for January CY2027, General Availability. Microsoft has not published the Edge version or rollout mechanics.
- **Configuration:** the pop-ups are user settings in Settings > Downloads, according to the roadmap item.

## Governance guidance

### Before rollout
- Check whether the **Ask where to save downloaded files** policy (PromptForDownloadLocation) is enabled for any users, since they will be the first to see the direct Save As dialog.
- Update user guides and helpdesk scripts that show the Open, Save as or Save prompt.
- Test Undo in the downloads list on a device where **Enable deleting browser and download history** (AllowDeletingBrowserHistory) is disabled, if your organisation sets it, to see how the two interact.

### At rollout
- Tell users that the Downloads menu may open when a download finishes and that either pop-up can be turned off in Settings > Downloads.
- Confirm that **Allow download restrictions** (DownloadRestrictions) still blocks the file types and SmartScreen verdicts you expect with the new flow.

### After rollout
- Watch helpdesk tickets about the missing Open option and the completion pop-up, and adjust communications.
- Check the Edge policy reference and release notes for a policy covering the download pop-ups, as none is documented at the time of writing (December 2026).

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users are asked where to save each file before downloading</strong><br><small>User</small><br><small class="controls__note">Existing policy, Windows and macOS 77 or later. Not stated to be the setting that triggers the new direct Save As dialog.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Ask where to save downloaded files <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/promptfordownloadlocation" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value PromptForDownloadLocation (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/promptfordownloadlocation" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Admin setting for the download start and completion pop-ups</strong><br><small>Tenant</small><br><small class="controls__note">The roadmap item describes both pop-ups as user settings in Settings &gt; Downloads.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether users can delete browsing and download history</strong><br><small>User</small><br><small class="controls__note">Existing policy. Disabling it also disables history sync and open tab sync. Not stated how it interacts with Undo in the downloads list.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Enable deleting browser and download history <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/allowdeletingbrowserhistory" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value AllowDeletingBrowserHistory (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/allowdeletingbrowserhistory" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which downloads Edge blocks without letting users override</strong><br><small>User</small><br><small class="controls__note">Existing policy; the roadmap item states existing download policies continue to apply.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Allow download restrictions <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/downloadrestrictions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value DownloadRestrictions (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/downloadrestrictions" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The three policies above are existing Edge policies; none is specific to this change. Microsoft has not stated whether the PromptForDownloadLocation policy, which its page describes as setting whether to ask where to save a file before downloading it, is the setting that triggers the new direct Save As dialog, though its description matches the roadmap's wording. Its page also says that if the policy is not configured, files are saved automatically to the default location and the user can change the setting.

The AllowDeletingBrowserHistory page says that disabling it stops users deleting browsing and download history and also disables history sync and open tab sync. Microsoft has not said whether removing an item from the downloads list counts as deleting download history.

On macOS, the same policies are set with the preference key names given on each policy page.

## Open questions

- Is the completion pop-up on by default for managed users, and will an Edge policy be added to set it? Watch the Edge Beta and Stable release notes.
- Is "Ask where to save each file before downloading" the setting controlled by the PromptForDownloadLocation policy, and does it replace the **Ask me what to do with each download** option that Microsoft's troubleshooting page lists at edge://settings/downloads?
- When AllowDeletingBrowserHistory is disabled, can users still remove items from the downloads list, and what does Undo restore?
- Which Edge version carries the change, and will it reach Windows and macOS at the same time?

<!-- rationale
risk: Low. The changes alter how the download prompts and Downloads menu look and behave, and the roadmap item states that existing download policies continue to apply.
cost: Low. The only cost the sources show is time to update user guidance and helpdesk scripts; Microsoft has not published licensing specific to this change.
impact: Medium. Users who are asked where to save each download get a changed flow, and anyone who downloads files may see the new completion pop-up; Microsoft has not stated its default.
-->

<!-- verifier-findings (2026-12-30, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Governance guidance: Before rollout, first bullet / availability: Users for whom PromptForDownloadLocation is enabled will be the first to see the direct Save As dialog. | Found: Searched: 'Microsoft Edge release notes completion pop-up direct Save As Undo downloads January 2027 default rollout version'; read roadmap and PromptForDownloadLocation; searched Beta/Stable notes. No source states these users receive the feature before other users. | Fix: Replace the first Before rollout bullet with: 'Check whether the Ask where to save downloaded files policy (PromptForDownloadLocation) is enabled for any users.' The policy documents save-location prompting, not priority in this feature's rollout.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Security & identity / behaviour: The Downloads menu shows previous downloads. | Found: To view the history of your previous downloads: ... Settings and more ... > Downloads ... In the Downloads popup, optionally select More options ... > Open downloads page. | Fix: Add https://learn.microsoft.com/legal/microsoft-edge/privacy#downloads to sources for the statement that the Downloads menu lists finished files. | Source: https://learn.microsoft.com/legal/microsoft-edge/privacy#downloads
-->
