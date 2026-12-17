---
title: "Microsoft Edge: restart to apply pending updates while the user is idle, with the RelaunchNotification policy set to Smart"
slug: "microsoft-edge-smarter-and-faster-update-application"
roadmapId: 581801
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "Edge can restart to apply a pending update while the user is idle or away, where admins set the RelaunchNotification policy to Smart. Microsoft's rollout begins in early January 2027; no admin action is required beforehand."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "January CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "unknown"
  notes: "Not yet published. The roadmap item and MC1596378 name no licence, and the RelaunchNotification policy page lists supported versions and settings but no licence requirement at the time of writing (December 2026)."
audiences: ["m365-admin","service-owner","security","change-adoption"]
tags: ["microsoft-edge","policy","group-policy","admin-controls","user-experience"]
sources:
  - title: "Microsoft 365 Roadmap: Microsoft Edge: Smarter and faster update application"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=581801"
    kind: "roadmap"
  - title: "MC1596378: Microsoft Edge: Apply pending updates when users are idle or away"
    url: "https://admin.microsoft.com/Adminportal/Home#/MessageCenter/:/messages/MC1596378"
    kind: "message-center"
  - title: "RelaunchNotification"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/relaunchnotification"
    kind: "learn"
  - title: "RelaunchNotificationPeriod"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/relaunchnotificationperiod"
    kind: "learn"
  - title: "RelaunchWindow"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/relaunchwindow"
    kind: "learn"
  - title: "Release notes for Microsoft Edge Beta Channel"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-relnote-beta-channel"
    kind: "learn"
  - title: "Monitoring dashboard"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-management-service-monitoring-dashboard"
    kind: "learn"
videos: []
related: ["microsoft-edge-security-update-alerts-in-the-edge-management-service","microsoft-edge-announcement-page-on-update-experience"]
controls:
  - governs: "Whether Edge restarts to apply a pending update while the user is idle or away (Smart), or only prompts"
    scope: "other"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Relaunch > Notify a user that a browser restart is recommended or required for pending updates"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/relaunchnotification"
    api:
      kind: "other"
      call: "Registry value RelaunchNotification (REG_DWORD) under SOFTWARE\\Policies\\Microsoft\\Edge, set to 5 (Smart)"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/relaunchnotification"
    note: "Values: Recommended (1), Required (2), Smart (5). Windows and macOS (preference key RelaunchNotification); not Android or iOS. Smart behaves like Required where idle restart isn't possible."
  - governs: "Length of the notification period that Smart and Required use before a forced restart"
    scope: "other"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Relaunch > Set the time period for update notifications"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/relaunchnotificationperiod"
    api:
      kind: "other"
      call: "Registry value RelaunchNotificationPeriod (REG_DWORD, milliseconds) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/relaunchnotificationperiod"
    note: "Default 604800000 milliseconds (one week) if not set."
  - governs: "Time window in which the end of the relaunch notification period falls"
    scope: "other"
    ui:
      surface: "Group Policy (Administrative Templates)"
      path: "Administrative Templates > Microsoft Edge > Relaunch > Set the time interval for relaunch"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/relaunchwindow"
    api:
      kind: "other"
      call: "Registry value RelaunchWindow (REG_SZ) under SOFTWARE\\Policies\\Microsoft\\Edge"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/relaunchwindow"
    note: "Its page describes deferring the forced restart under Required, does not mention Smart, and warns that setting it can delay application of software updates."
confidence: "medium"
created: "2026-11-20"
updated: "2026-12-17"
roadmapModified: "2026-11-19T23:37:54"
changes:
  - date: "2026-11-20"
    note: "New briefing: Edge idle restarts for pending updates, built from the roadmap item and the existing Relaunch policy pages."
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 59 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-20"
    note: "Corrected after verification: the three relaunch policies are now scoped to the users or computers targeted, with their full Group Policy routes; the idle-restart gap is narrowed to the RelaunchNotification reference; action set to review."
  - date: "2026-11-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 58 statements not yet confirmed"
  - date: "2026-11-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 64 statements not yet confirmed"
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 4 of 58 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-04"
    note: "Corrected after verification: Learn documents Smart (5) of RelaunchNotification for idle restarts, now in the idle-restart control row, risk and open questions; RelaunchNotificationPeriod sets the period Smart uses."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 62 statements confirmed"
  - date: "2026-12-17"
    note: "Added MC1596378 (rollout early to mid-January 2027, no act-by date): idle restarts apply only where RelaunchNotification is set to Smart, so the default is now admin opt-in; added the Beta 160 release note and the Edge management service idle-restart action."
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 72 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 4
verification:
  status: "held"
  date: "2026-12-17"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 72
  confirmed: 70
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "af2d6a862c37856836b39affba068957"
---

## What's changing

Microsoft Edge can restart itself to apply a pending update while the user is idle or away, when an administrator sets the RelaunchNotification policy to **Smart**. Microsoft's notice MC1596378 says the browser applies pending updates when users are idle or away when the policy is set to Smart, names organisations that configure the policy to Smart as the ones affected, and says devices with the policy set to Recommended or Required will experience no changes.

The RelaunchNotification page on Microsoft Learn documents the Smart (5) value: Edge attempts to restart while the user is idle or away, and if idle restart does not occur, the browser shows a required restart warning in the final hour of the notification period. Users have at least one hour after that warning before the browser restarts automatically, including when the warning appears after the notification period ends. The notification period defaults to seven days and is set with the RelaunchNotificationPeriod policy. Smart behaves like Required on platforms that can't restart on idle, and the page states that the user's session is restored when the browser restarts. The page does not describe how Edge decides that a user is idle or away at the time of writing (December 2026).

For comparison, the same page says that if the policy is not configured, Edge adds a recycle icon at the far right of the top menu bar to prompt a restart; Recommended shows a recurring warning that users can dismiss; Required restarts the browser automatically as soon as the notification period passes.

The roadmap item lists the change as In development, release phase General Availability, with a target of January CY2027 for the Worldwide (Standard Multi-Tenant) cloud. MC1596378 gives the rollout as beginning in early January 2027 and expected to complete by mid-January 2027, says the rollout will happen automatically, and sets no act-by date: no administrator action is required before rollout begins. The Edge Beta channel release notes for version 160.0.4443.8 (December 8, 2026) list the feature and the added Smart (5) option, so Learn already documents Smart while the roadmap still lists the item as In development.

## Why it matters

Smart is an opt-in way to get updates applied sooner on machines where people leave Edge open for days. Under Required, the browser restarts automatically once the notification period passes, whoever is at the keyboard; Smart first tries to restart while the user is idle or away and falls back to a warning in the final hour of the period. For tenants that already enforce Required, Smart is the setting to evaluate, because it keeps a forced restart as the backstop while aiming to avoid interrupting work.

If nobody acts, Microsoft's notice says devices set to Recommended or Required see no change, and it names only organisations that set Smart as affected. Tenants that have already deployed Smart, which Learn documents now, should expect idle restarts on those devices once the rollout reaches them in January 2027.

## Risk assessment

**Data exposure**
- No new data access: the change restarts the browser to apply an update. The RelaunchNotification page says the user's session is restored when the browser restarts; it does not say whether unsaved input in open web forms survives, so test the line-of-business web apps users keep open before moving them to Smart.

**Security & identity**
- Smart aims to apply pending browser updates sooner on devices where users rarely close Edge, which shortens the time a device runs an unpatched version. The RelaunchWindow page warns that setting that policy can delay application of software updates; it describes deferring the forced restart under Required and does not mention Smart.

**Autonomy & actions**
- Edge restarts itself, without the user choosing to, when it judges the user idle or away. Microsoft Learn does not document how idleness is detected. Where an idle restart does not happen, the user sees a required restart warning in the final hour of the notification period and has at least one hour before an automatic restart.

**Change & support**
- Expect questions from users who return to find Edge restarted. On platforms that can't restart on idle, Smart behaves like Required, so those devices get the automatic restart after the notification period instead.
- The RelaunchNotification policy is supported on Windows and macOS from version 77, and not on Android or iOS.

## Cost and licensing

No licence is named for this feature. The roadmap item and MC1596378 name none, and the RelaunchNotification policy page lists supported versions and policy settings but no licence requirement at the time of writing (December 2026). No meter is documented for it.

The cost the sources show is indirect: admin time to choose a relaunch setting, pilot Smart on a group of devices and brief users and the help desk.

## Scope

- **Who is affected:** organisations that configure RelaunchNotification to Smart, according to MC1596378. Devices set to Recommended or Required see no change.
- **Platforms:** the RelaunchNotification policy is supported on Windows and macOS (version 77 and later) and not on Android or iOS. The roadmap item lists the platform as Web. Smart behaves like Required on platforms that can't restart on idle.
- **Versions:** the Edge Beta channel release notes for version 160.0.4443.8 list the Smart option. The Stable channel version that brings it is not stated in the roadmap item or the notice.
- **Cloud and phase:** Worldwide (Standard Multi-Tenant), General Availability, as the roadmap item lists. No US Government clouds are listed.
- **Rollout:** MC1596378 says rollout begins in early January 2027 and is expected to complete by mid-January 2027, automatically.
- **How it is set:** on Windows through Group Policy (MSEdge.admx) or the registry; on macOS through the RelaunchNotification preference key.

## Governance guidance

### Before rollout
- Inventory the current values of RelaunchNotification, RelaunchNotificationPeriod and RelaunchWindow in Group Policy, the registry and macOS preference profiles, and list any devices already set to Smart (5), since those start idle restarts when the rollout reaches them.
- Decide which device groups should move from Required, Recommended or unset to Smart, and what notification period they need (the default is 604800000 milliseconds, one week).
- Brief the help desk that Edge on Smart devices may restart while users are away and should restore the session afterwards.
### At rollout
- Set RelaunchNotification to Smart (5) for a pilot group of Windows and macOS devices once the rollout begins in early January 2027, and record whether Edge restarts while users are away.
- Test a pilot device that also has RelaunchWindow configured, to see whether the window defers idle restarts under Smart.
- Check that sessions and the web apps users keep open come back as expected after an idle restart.
### After rollout
- Review help-desk tickets about unexpected restarts and lost input before extending Smart to further device groups.
- Adjust RelaunchNotificationPeriod for groups where users report the final-hour warning too often.
- Watch the RelaunchNotification page for a description of how Edge detects that a user is idle.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Edge restarts to apply a pending update while the user is idle or away (Smart), or only prompts</strong><br><small class="controls__note">Values: Recommended (1), Required (2), Smart (5). Windows and macOS (preference key RelaunchNotification); not Android or iOS. Smart behaves like Required where idle restart isn't possible.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Relaunch › Notify a user that a browser restart is recommended or required for pending updates <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/relaunchnotification" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value RelaunchNotification (REG_DWORD) under SOFTWARE\Policies\Microsoft\Edge, set to 5 (Smart)</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/relaunchnotification" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Length of the notification period that Smart and Required use before a forced restart</strong><br><small class="controls__note">Default 604800000 milliseconds (one week) if not set.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Relaunch › Set the time period for update notifications <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/relaunchnotificationperiod" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value RelaunchNotificationPeriod (REG_DWORD, milliseconds) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/relaunchnotificationperiod" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Time window in which the end of the relaunch notification period falls</strong><br><small class="controls__note">Its page describes deferring the forced restart under Required, does not mention Smart, and warns that setting it can delay application of software updates.</small></td><td data-label="Admin UI"><strong>Group Policy (Administrative Templates)</strong><br>Administrative Templates › Microsoft Edge › Relaunch › Set the time interval for relaunch <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/relaunchwindow" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry value RelaunchWindow (REG_SZ) under SOFTWARE\Policies\Microsoft\Edge</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/relaunchwindow" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Smart (5) is a value of the existing RelaunchNotification policy, not a separate policy, so setting that policy is how idle restarts are turned on. RelaunchNotificationPeriod sets the notification period that Smart uses. The RelaunchWindow page describes deferring the end of the notification period when RelaunchNotification is set to Required and does not mention Smart. According to their Learn pages, all three policies can be mandatory and cannot be recommended, and on macOS each has a preference key of the same name.

The Edge management service monitoring dashboard has a separate **Force auto restart when device is idle** action for out-of-date devices, which its page says automatically restarts Edge to apply a pending update when the user's device is detected as idle; see the [Monitoring dashboard](https://learn.microsoft.com/deployedge/microsoft-edge-management-service-monitoring-dashboard) page. That page does not say whether the action uses the Smart value, so check how it interacts with a RelaunchNotification value set through Group Policy before using both.

## Open questions

- How does Edge decide that a user is idle or away, and how long must a device be idle before it restarts? Watch the RelaunchNotification page on Microsoft Learn.
- Does anything change on devices where RelaunchNotification is not configured? MC1596378 names only organisations that set Smart as affected; watch Message center.
- Which Stable channel version of Edge brings idle restarts, and what does Smart do on devices that are not yet on it? Watch the Edge Stable channel release notes.
- Does RelaunchWindow defer an idle restart under Smart, or only the forced restart under Required?
- Which platforms count as unable to restart on idle, where Smart behaves like Required?

<!-- rationale
risk: Low. Idle restarts happen only where an administrator sets RelaunchNotification to Smart, and the policy page says the user's session is restored when the browser restarts.
cost: Low. The only cost the sources show is admin time to choose a relaunch setting, pilot it and brief the help desk; no licence or meter for this feature is published.
impact: Medium. Users on devices where Smart is set will see Edge restart on its own while they are away; devices set to Recommended or Required see no change, according to MC1596378.
-->

<!-- verifier-findings (2026-12-17, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Data exposure / behaviour: The change introduces no new data access. | Found: Searched: Microsoft Edge smarter faster update application idle restarts data access permissions. Read RelaunchNotification, Beta 160 release notes, Monitoring dashboard and privacy search excerpts; none states that Smart introduces no new data access. | Fix: Remove 'No new data access:' and retain 'The change restarts the browser to apply an update.'
- [contradicted, blocker] controls[0].governs; Governance controls: first row / behaviour: The RelaunchNotification control chooses between Smart idle restarts and prompting only. | Found: If you set the policy to 'Required', a recurring warning prompts users that the browser will be restarted automatically as soon as a notification period passes. | Fix: In controls[0].governs and the matching rendered table label, remove ', or only prompts', leaving 'Whether Edge restarts to apply a pending update while the user is idle or away (Smart)'. Required is not a prompt-only alternative. | Source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/relaunchnotification
-->
