---
title: "Power Automate for desktop: automatic recovery of unsaved desktop flow work after unexpected failures"
slug: "power-automate-auto-recovery-of-desktop-flows"
roadmapId: 580473
topic: "power-platform"
products: ["Power Automate"]
summary: "Microsoft plans to recover desktop flows automatically after unexpected failures so makers keep unsaved changes. Targeted for general availability in March CY2027. No admin control is documented, so there is nothing to configure."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "March CY2027"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's Prerequisites and limitations page lists the desktop flow designer as available with a Microsoft account, a work or school account and an organization premium account. No licence or charge specific to auto-recovery is published."
audiences: ["power-platform-admin","maker"]
tags: ["power-automate","desktop-flows","resilience"]
sources:
  - title: "Power Automate: Auto-recovery of desktop flows"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=580473"
    kind: "roadmap"
  - title: "Version control in Power Automate for desktop"
    url: "https://learn.microsoft.com/power-automate/desktop-flows/version-control"
    kind: "learn"
  - title: "Power Automate for desktop - Build 2604"
    url: "https://learn.microsoft.com/power-platform/released-versions/power-automate-desktop/2604"
    kind: "learn"
  - title: "Prerequisites and limitations"
    url: "https://learn.microsoft.com/power-automate/desktop-flows/requirements"
    kind: "learn"
  - title: "Governance in Power Automate for desktop"
    url: "https://learn.microsoft.com/power-automate/desktop-flows/governance"
    kind: "learn"
  - title: "Explore the cloud flows designer"
    url: "https://learn.microsoft.com/power-automate/flows-designer"
    kind: "learn"
  - title: "List tenant settings (preview)"
    url: "https://learn.microsoft.com/power-platform/admin/list-tenantsettings"
    kind: "learn"
videos: []
related: ["power-automate-self-healing","power-automate-build-and-visualize-desktop-flows-using-flowchart-mode","power-automate-desktop-flows-debug-flows-using-variable-default-values"]
controls:
  - governs: "Whether auto-recovery of desktop flows is on, per machine or per tenant"
    scope: "tenant"
    ui: null
    api: null
    note: "Neither the registry entries on the Governance in Power Automate for desktop page nor the Power Platform tenant settings list include a recovery setting at the time of writing (December 2026)."
confidence: "low"
created: "2026-12-24"
updated: "2026-12-24"
roadmapModified: "2026-12-23T23:59:08"
changes:
  - date: "2026-12-24"
    note: "New briefing: planned auto-recovery of unsaved desktop flow work, targeted for March CY2027, with no admin control documented yet."
  - date: "2026-12-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 48 statements not yet confirmed"
  - date: "2027-01-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 54 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2027-01-01"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 54
  confirmed: 51
  unconfirmed: 2
  contradicted: 1
  attempts: 0
  hash: "316cea4af6ceb6978da68ed6083395fd"
---

## What's changing

Microsoft plans for Power Automate to recover desktop flows automatically after unexpected failures, so that makers keep work in progress and unsaved changes instead of rebuilding them. Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description.

The roadmap item states that makers "can quickly resume their work without having to recreate changes made before the failure". It does not say which failures are covered (a designer crash, a machine restart, a lost connection), where the recovered copy is kept, or whether makers are asked before a recovered version replaces what was last saved. Microsoft has not stated whether the feature is on when it arrives.

The roadmap record lists the item as In development, targeted for general availability in March CY2027, on the Desktop platform, in the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

Version control is today's documented way to keep and restore desktop flow drafts. Where it for desktop flows is enabled, every draft and published version is stored in Dataverse and can be restored from the version history pane in the designer, and Microsoft's own best practice is to save drafts frequently. Release notes for Power Automate for desktop build 2604 say that changes made in the designer now create an unsaved version. Auto-recovery is aimed at the gap before a maker saves. For cloud flows, Microsoft already documents a similar safeguard: the new cloud flows designer saves a copy to browser storage when a save fails and offers a **Recover flow** button. Microsoft has not said whether the desktop feature works the same way.

For a service owner this is mainly a support change: fewer tickets about lost designer work, and makers who may need to be told how a recovered flow relates to their last saved draft or published version. Microsoft has not stated what happens on arrival, so plan to tell makers about it once Microsoft documents it rather than to configure anything.

## Risk assessment

**Data exposure**
- Recovery keeps copies of flow definitions that a maker has not saved. Microsoft has not said whether those copies sit on the maker's machine or in Dataverse, or how long they are kept. Saved desktop flows already live in Dataverse for work or school accounts and in OneDrive for Microsoft accounts, per the Prerequisites and limitations page.

**Security & identity**
- No change described: the roadmap item names no new sign-in, connection or permission.

**Autonomy & actions**
- The roadmap describes recovery of a maker's work, not a flow that runs on its own. Whether "unexpected failures" also covers interrupted flow runs is not stated; see Open questions.

**Change & support**
- A recovered copy could differ from the latest draft or published version in version control. Makers need to know which one they are editing before they publish. Microsoft has not described how the two interact.

## Cost and licensing

The Prerequisites and limitations page for Power Automate for desktop lists the **Easy-to-use designer** as available with a Microsoft account, a work or school account and an organization premium account. The roadmap item describes auto-recovery as part of makers' work on desktop flows, and Microsoft has not published a licence, price or meter specific to it at the time of writing (December 2026). The only cost known now is the time to tell makers about it.

## Scope

- **Who**: makers who create or edit desktop flows in Power Automate for desktop.
- **Clouds**: Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Platform**: Desktop.
- **Release phase and date**: general availability, targeted for March CY2027; status In development.
- **Prerequisites**: not yet published. Whether it depends on version control for desktop flows, which needs the environment and flow to use the v2 schema, is not stated.

## Governance guidance

### Before rollout
- Tell desktop flow makers that Microsoft plans automatic recovery of unsaved work, targeted for March CY2027, and that until it ships, saving drafts is the documented way to keep their work.
- Point makers in environments with version control for desktop flows to the version history pane, where Restore saves a selected version as a draft and flags it as the latest version.

### At rollout
- Check the Power Automate for desktop release notes for the build that introduces auto-recovery and for where recovered copies are kept.
- Confirm, before makers on shared or unattended machines rely on it, whether recovered copies stay on the local machine.

### After rollout
- Check the Governance in Power Automate for desktop page for a registry entry that controls recovery, and add it to the machine configuration baseline if one appears.
- Ask makers whether recovered flows matched their last work, and raise differences from the latest saved version with Microsoft support.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether auto-recovery of desktop flows is on, per machine or per tenant</strong><br><small>Tenant</small><br><small class="controls__note">Neither the registry entries on the Governance in Power Automate for desktop page nor the Power Platform tenant settings list include a recovery setting at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft documents no admin control for auto-recovery at the time of writing (December 2026). Power Automate for desktop is governed on each machine through Windows registry entries, and the Governance in Power Automate for desktop page lists none for recovery of unsaved work. The Power Platform tenant settings list has no setting for it either. Version control for desktop flows is the documented way to save and restore drafts today; it rolls out gradually by environment and keeps versions for 12 months, except the latest published version.

## Open questions

- Does auto-recovery cover only unsaved changes in the desktop flow designer, or also desktop flow runs interrupted by a failure? Watch the Learn page for the feature when it is published.
- Where are recovered copies kept (on the maker's machine or in Dataverse), and for how long?
- Is the feature on by default, and will there be a registry entry or tenant setting to turn it off? Watch the Governance in Power Automate for desktop page.
- How does a recovered copy relate to the latest draft and published version in version control, and does recovery need the v2 schema?
- Which Power Automate for desktop build delivers it? Watch the Power Automate for desktop release notes and Message center.

<!-- rationale
risk: Low. The feature preserves a maker's own unsaved work on a desktop flow; Microsoft has not yet said where recovered copies are kept, which is the one point to confirm.
cost: Low. The only known cost is telling makers about it. The desktop flow designer is available with all three sign-in account types, and no licence or charge specific to auto-recovery is published.
impact: Medium. Makers who build desktop flows in Power Automate for desktop notice it; people who only run flows or use cloud flows do not.
-->

<!-- verifier-findings (2027-01-01, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Data exposure / behaviour: Desktop flow auto-recovery keeps copies of flow definitions that a maker has not saved. | Found: Searched: "Power Automate" "desktop" "auto-recovery" unsaved default prerequisites storage retention. Read roadmap record, desktop flow designer, version control and Build 2604; none specifies a copy-keeping mechanism for planned desktop flow auto-recovery. | Fix: Replace 'Recovery keeps copies of flow definitions that a maker has not saved.' with 'The roadmap describes preserving work in progress and minimizing the loss of unsaved changes.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [unsupported, minor] rationale: impact / behaviour: People who only run flows or use cloud flows do not notice desktop flow auto-recovery. | Found: Searched: "Power Automate for desktop" automatic recovery unsaved flow designer interrupted runs; "Auto-recovery of desktop flows". Read roadmap record, desktop flow designer, version control and Build 2604. None states that run-only or cloud-flow users cannot notice effects from the change. | Fix: Delete '; people who only run flows or use cloud flows do not' from the impact rationale. Keep 'Medium. Makers who build desktop flows in Power Automate for desktop notice it.'
- [contradicted, minor] Governance guidance: Before rollout; Governance controls / consistency: The checklist directs readers to version-history restoration, but the controls table has no row for that control. | Found: Checklist: 'Point makers in environments with version control for desktop flows to the version history pane, where Restore saves a selected version as a draft and flags it as the latest version.' Table's sole control: 'Whether auto-recovery of desktop flows is on, per machine or per tenant'. | Fix: Remove the Before rollout bullet beginning 'Point makers in environments with version control for desktop flows to the version history pane'. It directs readers to a restoration control that has no controls-table row.
-->
