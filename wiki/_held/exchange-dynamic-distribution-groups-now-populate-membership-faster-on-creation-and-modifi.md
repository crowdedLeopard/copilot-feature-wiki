---
title: "Exchange Online: dynamic distribution groups of up to 5,000 members get their membership on creation or rule change"
slug: "exchange-dynamic-distribution-groups-now-populate-membership-faster-on-creation-and-modifi"
roadmapId: 560550
topic: "modern-work"
products: ["Exchange"]
summary: "Exchange Online now fills the membership list of a dynamic distribution group with 5,000 members or fewer as soon as it is created or its rules change, instead of up to 2 hours later. No admin action is needed."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "none"
impact: "low"
defaultState: "on"
action: "none"
licensing:
  model: "included"
  notes: "Included with Exchange Online: dynamic distribution groups are one of the group types Exchange Online supports, and the Exchange Online service description lists Distribution Groups under Recipients in its feature availability table. No separate licence or charge is published for this change."
audiences: ["m365-admin","service-owner"]
tags: ["exchange","dynamic-distribution-groups","powershell","performance"]
sources:
  - title: "Exchange: Dynamic distribution groups now populate membership faster on creation and modification"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=560550"
    kind: "roadmap"
  - title: "Create and manage dynamic distribution groups in Exchange Online"
    url: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-dynamic-distribution-groups/create-manage-dynamic-distribution-groups"
    kind: "learn"
  - title: "Feature permissions in Exchange Online"
    url: "https://learn.microsoft.com/exchange/permissions-exo/feature-permissions"
    kind: "learn"
  - title: "Create and manage distribution lists in Exchange Online"
    url: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-distribution-groups/manage-distribution-groups"
    kind: "learn"
  - title: "Exchange Online service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-service-description"
    kind: "learn"
videos: []
related: []
controls:
  - governs: "Membership rules that decide who is in a dynamic distribution group"
    scope: "group"
    ui:
      surface: "Exchange admin center"
      path: "Recipients > Groups > Dynamic distribution list > group > Members"
      docs: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-dynamic-distribution-groups/create-manage-dynamic-distribution-groups"
    api:
      kind: "powershell"
      call: "Set-DynamicDistributionGroup -Identity <DDGIdentity> -RecipientFilter <custom recipient filter>"
      docs: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-dynamic-distribution-groups/create-manage-dynamic-distribution-groups"
    note: "The EAC handles pre-canned filters only; custom recipient filters are changed with PowerShell. Requires Organization Management, Recipient Management, an equivalent custom role group, or an equivalent management role."
  - governs: "Previewing which recipients a filter matches before applying it"
    scope: "group"
    ui: null
    api:
      kind: "powershell"
      call: "Get-Recipient -RecipientPreviewFilter <custom recipient filter> -ResultSize 100"
      docs: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-dynamic-distribution-groups/create-manage-dynamic-distribution-groups"
    note: "Learn states preview is not available in the EAC. Results reflect recipients at the time the command runs."
  - governs: "Checking a group's stored membership list after creation or a rule change"
    scope: "group"
    ui:
      surface: "Exchange admin center"
      path: "Recipients > Groups > Dynamic distribution list > group > Members > View all members"
      docs: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-dynamic-distribution-groups/create-manage-dynamic-distribution-groups"
    api:
      kind: "powershell"
      call: "Get-DynamicDistributionGroupMember -Identity <DDGIdentity>"
      docs: "https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-dynamic-distribution-groups/create-manage-dynamic-distribution-groups"
    note: "Read-only check of the list Exchange uses for delivery and mail flow rules."
confidence: "high"
created: "2026-12-11"
updated: "2026-12-11"
roadmapModified: "2026-06-05T22:00:28"
changes:
  - date: "2026-12-11"
    note: "New briefing: dynamic distribution groups of 5,000 members or fewer are populated on creation or rule change, launched late May 2026."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 42 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-12-11"
    note: "Corrected the role requirement to include equivalent custom role groups and management roles, limited the no-wait statement to groups of 5,000 members or fewer, and removed the role-check step that had no control row."
  - date: "2026-12-11"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 44 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-11"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 44
  confirmed: 43
  unconfirmed: 0
  contradicted: 1
  attempts: 2
  hash: "f59d60a0a2e6fc91d0436eaa5dee26a4"
---

## What's changing

Exchange Online now calculates the membership list of a dynamic distribution group (DDG, a mail group whose members are chosen by rules on recipient attributes such as department) as part of creating the group or changing its rules, when those rules return 5,000 members or fewer. Microsoft Learn states that, starting in late May 2026, for such groups "the creation operation populates the membership list immediately, and the DDG is available for use right away", and a change to the membership rules "recalculates the membership list immediately".

Groups whose rules return more than 5,000 members keep the background process: population after creation and recalculation after a rule change complete within up to 2 hours, and a changed group keeps using its previous membership list in the meantime. Learn states that a new group in this case has no members and isn't ready for use until the calculation finishes. For these larger groups a warning now appears at creation or modification time, in both the Exchange admin center (EAC) and Exchange Online PowerShell.

What does not change is the routine refresh: every DDG's stored list is still refreshed at least once every 24 hours, regardless of size. A user whose department or other attribute changes is therefore still added to or removed from a group only at that refresh, not at once.

The roadmap item is Launched, released to General Availability for Worldwide (Standard Multi-Tenant), with a target of May CY2026, which matches the late May 2026 date on the Learn page.

## Why it matters

For groups whose membership rules return 5,000 members or fewer, the wait of up to 2 hours after creating a DDG or editing its rules is gone, so provisioning scripts, runbooks and helpdesk instructions that wait or poll before using a new group can be simplified for groups of 5,000 members or fewer. Learn describes this as the service's behaviour from late May 2026, so it already applies to every tenant in the listed cloud without anyone acting.

The flip side is that there is no longer a delay in which to catch a wrong rule on a smaller group: an edited filter applies as soon as the modification operation completes, and mail flow rules that reference the group use the same stored list. The routine 24-hour refresh is unchanged, so expectations need setting correctly: the speed-up covers creating a group and changing its rules, not a user's attributes changing.

## Risk assessment

**Data exposure**
- A rule change on a group of 5,000 or fewer members now changes who receives mail sent to it immediately; a filter that matches too many recipients exposes the next message to them. Preview the filter with Get-Recipient -RecipientPreviewFilter before applying it (controls table).

**Security & identity**
- No change: the feature alters when the list is calculated, not who can create or edit groups. Managing recipients requires Organization Management, Recipient Management, an equivalent custom role group, or an equivalent management role.

**Autonomy & actions**
- No change: membership is still decided only by the rules an administrator sets.

**Change & support**
- Groups over 5,000 members still take up to 2 hours and now show a warning in the EAC and PowerShell; scripts that treat any output as an error may need adjusting.
- Users who change department still join or leave a group only at the refresh that runs at least once every 24 hours, which is a likely source of helpdesk questions now that new groups fill at once.

## Cost and licensing

Dynamic distribution groups are part of Exchange Online. The page on distribution lists in Exchange Online names them as one of the four types of groups Exchange Online supports for distributing messages, and the Exchange Online service description lists Distribution Groups under Recipients in its feature availability table, which covers standalone plans.

Microsoft publishes no separate licence, meter or charge for the faster population at the time of writing (December 2026). The only indirect cost is admin time to review provisioning scripts and guidance.

## Scope

- **Groups:** dynamic distribution groups in Exchange Online whose membership rules return 5,000 members or fewer. Larger groups keep background population of up to 2 hours.
- **Operations:** creating a group and changing its membership rules. The routine refresh of at least once every 24 hours is unchanged.
- **Roles:** managing the Recipients feature in Exchange Online requires Organization Management, Recipient Management, an equivalent custom role group, or an equivalent management role.
- **Clouds:** the roadmap record lists Worldwide (Standard Multi-Tenant).
- **Platforms:** the roadmap record lists Desktop.
- **Release:** Launched, General Availability, target May CY2026; Learn gives late May 2026.

## Governance guidance

### Before rollout
- Preview each new or edited custom recipient filter with Get-Recipient -RecipientPreviewFilter before applying it, since groups of 5,000 or fewer members use the new list straight away.
- Review provisioning scripts and runbooks that create or edit a DDG and then wait or poll for membership, and remove the wait for groups of 5,000 or fewer members.
- Update helpdesk guidance to say that new groups and rule changes fill at once, but attribute changes on users still wait for the 24-hour refresh.

### At rollout
- Check the membership of a new or changed group under Members > View all members in the EAC, or with Get-DynamicDistributionGroupMember, before announcing its address.
- Handle the warning shown for groups over 5,000 members in scripts, and plan for up to 2 hours before such a group is usable or its new list applies.

### After rollout
- Recheck groups used in mail flow rules after any rule change, because those rules use the same stored membership list.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Membership rules that decide who is in a dynamic distribution group</strong><br><small>Group</small><br><small class="controls__note">The EAC handles pre-canned filters only; custom recipient filters are changed with PowerShell. Requires Organization Management, Recipient Management, an equivalent custom role group, or an equivalent management role.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Recipients › Groups › Dynamic distribution list › group › Members <a href="https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-dynamic-distribution-groups/create-manage-dynamic-distribution-groups" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-DynamicDistributionGroup -Identity &lt;DDGIdentity&gt; -RecipientFilter &lt;custom recipient filter&gt;</code> <a href="https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-dynamic-distribution-groups/create-manage-dynamic-distribution-groups" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Previewing which recipients a filter matches before applying it</strong><br><small>Group</small><br><small class="controls__note">Learn states preview is not available in the EAC. Results reflect recipients at the time the command runs.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Get-Recipient -RecipientPreviewFilter &lt;custom recipient filter&gt; -ResultSize 100</code> <a href="https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-dynamic-distribution-groups/create-manage-dynamic-distribution-groups" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Checking a group's stored membership list after creation or a rule change</strong><br><small>Group</small><br><small class="controls__note">Read-only check of the list Exchange uses for delivery and mail flow rules.</small></td><td data-label="Admin UI"><strong>Exchange admin center</strong><br>Recipients › Groups › Dynamic distribution list › group › Members › View all members <a href="https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-dynamic-distribution-groups/create-manage-dynamic-distribution-groups" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Get-DynamicDistributionGroupMember -Identity &lt;DDGIdentity&gt;</code> <a href="https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-dynamic-distribution-groups/create-manage-dynamic-distribution-groups" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

These are the existing settings that decide a DDG's membership; none of them switches the faster population on or off, and Learn describes no setting that does. Groups built with pre-canned filters can be created and edited in the EAC; groups with custom recipient filters can be changed only with Exchange Online PowerShell. Previewing membership is available only in PowerShell, and preview results reflect recipients at the time the command runs. Learn points to the Recipients entry of Feature permissions in Exchange Online, which lists the Organization Management and Recipient Management role groups; that page also accepts an equivalent custom role group or an equivalent management role.

## Open questions

- Which behaviour applies to a group whose rules return exactly 5,000 members? The Learn page says "5,000 members or fewer" are populated immediately but elsewhere gives up to 2 hours for rule changes on groups "with 5,000 or more members". Watch the Learn page.
- Will the immediate population reach dynamic distribution groups in the US Government clouds? The roadmap record lists only Worldwide (Standard Multi-Tenant).
- What exact text does the warning for groups over 5,000 members carry, so that scripts can detect it reliably? Watch the Learn page and Message center.

<!-- rationale
risk: Low. The change only alters when an existing Exchange Online membership list is calculated; the one new exposure is that a mistaken rule change on a group of 5,000 or fewer members takes effect at once.
cost: None. Dynamic distribution groups are part of Exchange Online, and Microsoft publishes no separate licence or charge for the faster population.
impact: Low. Exchange administrators and scripts that create or edit dynamic distribution groups notice; recipients see no change beyond mail reaching a new group sooner.
-->

<!-- verifier-findings (2026-12-11, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance guidance: Before rollout, helpdesk guidance / consistency: The helpdesk checklist tells readers that new groups and rule changes fill at once without limiting that statement to groups of 5,000 members or fewer. | Found: Update helpdesk guidance to say that new groups and rule changes fill at once | Groups whose rules return more than 5,000 members keep the background process: population after creation and recalculation after a rule change complete within up to 2 hours | Fix: Replace that bullet with: 'Update helpdesk guidance to say that groups whose rules return 5,000 members or fewer fill at once on creation or rule changes, but attribute changes on users still wait for the next routine refresh.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing; Why it matters; Risk assessment: Change & support; Scope; Governance guidance / behaviour: Every DDG retains its routine membership refresh at least once every 24 hours, regardless of size. | Found: After initial population, the system refreshes every DDG's membership list at least once every 24 hours, regardless of group size. | Fix: Add a source caveat: 'The Set-DynamicDistributionGroup reference still describes membership as recalculated whenever an email is sent; the Exchange Online management guide instead documents a stored list with routine refresh at least once every 24 hours.' Cite https://learn.microsoft.com/powershell/module/exchangepowershell/set-dynamicdistributiongroup alongside the existing management guide. | Source: https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-dynamic-distribution-groups/create-manage-dynamic-distribution-groups
- [supported, minor] controls[2].ui; Governance controls table; Governance guidance: At rollout / admin-path: Stored DDG membership can be viewed in the EAC through Recipients > Groups > Dynamic distribution list > group > Members > View all members. | Found: Select Recipients > Groups > Dynamic distribution list. | Select the desired group from the group list. | Navigate to the Members tab. | Under the Members section, select View all members. | Fix: Include the intervening section heading in controls[2].ui.path and the rendered route: 'Recipients > Groups > Dynamic distribution list > group > Members > Members > View all members'. The first Members is the tab; the second is the section on that tab. | Source: https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-dynamic-distribution-groups/create-manage-dynamic-distribution-groups
-->
