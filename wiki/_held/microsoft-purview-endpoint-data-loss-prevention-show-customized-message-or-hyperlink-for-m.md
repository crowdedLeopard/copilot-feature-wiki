---
title: "Microsoft Purview Endpoint DLP: custom message and link in the notification for multiple files (GCC, GCC High, DoD)"
slug: "microsoft-purview-endpoint-data-loss-prevention-show-customized-message-or-hyperlink-for-m"
roadmapId: 547832
topic: "governance"
products: ["Microsoft Purview"]
summary: "When a DLP action on a device involves several files, the policy tip now lists each file and its status, and can carry the rule's custom message or link. Admins should check their custom notification text reads well for multiple files."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "The Microsoft Purview service description lists Endpoint Data Loss Prevention (DLP) as included in Microsoft 365 E5/A5/G5, Microsoft Purview Suite/EDU/GOV/FLW and related plans. Nothing specific to the multiple-file notification is published."
audiences: ["compliance","security","change-adoption"]
tags: ["dlp","endpoint-dlp","purview","gcc","gcc-high","dod"]
sources:
  - title: "Data Loss Prevention policy reference"
    url: "https://learn.microsoft.com/purview/dlp-policy-reference"
    kind: "learn"
  - title: "Learn about Microsoft Purview Data Loss Prevention just-in-time protection"
    url: "https://learn.microsoft.com/purview/endpoint-dlp-learn-about-jit"
    kind: "learn"
  - title: "Learn about Endpoint data loss prevention"
    url: "https://learn.microsoft.com/purview/endpoint-dlp-learn-about"
    kind: "learn"
  - title: "Configure endpoint data loss prevention settings"
    url: "https://learn.microsoft.com/purview/dlp-configure-endpoint-settings"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Help prevent unauthorized sensitive data sharing with block actions and allow overrides"
    url: "https://learn.microsoft.com/purview/endpoint-dlp-create-policy-unauthorized-data-sharing"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 547832"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=547832"
    kind: "roadmap"
  - title: "Whether a device DLP rule shows policy tip notifications to users on endpoint devices (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/endpoint-dlp-create-policy-auto-quarantine-for-onedrive"
    kind: "learn"
  - title: "Whether a device DLP rule shows policy tip notifications to users on endpoint devices (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-dlpcompliancerule"
    kind: "learn"
videos: []
related: ["endpoint-dlp","microsoft-purview-endpoint-data-loss-prevention-add-support-of-hyperlinks-in-warn-and-bloc","microsoft-purview-endpoint-data-loss-prevention-allow-customer-to-scope-jit-audit-to-speci"]
controls:
  - governs: "Whether a device DLP rule shows policy tip notifications to users on endpoint devices"
    scope: "other"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data loss prevention > Policies > policy > Edit policy > Customize advanced DLP rules > rule > User notifications > Endpoint devices > Show users a policy tip notification when an activity"
      docs: "https://learn.microsoft.com/purview/endpoint-dlp-create-policy-auto-quarantine-for-onedrive"
    api:
      kind: "powershell"
      call: "Set-DlpComplianceRule -Identity <rule name> -NotifyUserType PolicyTip"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-dlpcompliancerule"
    note: "Turn User notifications on first. The cmdlet reference describes NotifyUserType as the notification type for the rule and does not mention endpoint devices. Security & Compliance PowerShell only."
  - governs: "Tenant-wide switch for the multiple-file notification layout"
    scope: "tenant"
    ui: null
    api: null
    note: "Endpoint settings apply to all device DLP policies but list no option for how multiple files are shown in a notification."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-03-09T23:15:17"
changes:
  - date: "2026-11-29"
    note: "New briefing on the multiple-file Endpoint DLP notification with custom message or link, for GCC, GCC High and DoD."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 49 statements contradicted, 5 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected: reworded unsupported statements about single-file notification text, the Get Support link and identity changes; removed checklist steps for customisation settings that have no row in the controls table."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 43 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-11-29"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 43
  confirmed: 39
  unconfirmed: 2
  contradicted: 2
  attempts: 2
  hash: "b28633a1f03340a868a8514290257609"
---

## What's changing

When an Endpoint DLP (Microsoft Purview data loss prevention on onboarded devices) rule acts on several files at once, the notification the user sees, called a policy tip or toast, will list the files and the status of each. The roadmap title adds that the customised message or hyperlink set in the rule is shown in this multiple-file notification. Microsoft Learn does not yet describe the multiple-file layout itself, so what follows about its behaviour is the roadmap's description.

Learn already documents the pieces it builds on. For a rule whose location is Devices only, the [DLP policy reference](https://learn.microsoft.com/purview/dlp-policy-reference) says the administrator can customise the notification title and content and add a hyperlink in the form of a *Get Support* button that appears on the Windows 10/11 device. Title and content accept tokens such as %%FileName%% and %%PolicyName%%. Separately, the [just-in-time protection page](https://learn.microsoft.com/purview/endpoint-dlp-learn-about-jit) describes a consolidated toast that shows the final policy verdict when a user acts on multiple files.

This roadmap item is the US Government version: it lists GCC, GCC High and DoD. Its status is Launched, with a target of February CY2026, release phase General Availability and platform Web. Learn describes the customised notification on Windows 10/11 devices; the record lists Web.

## Why it matters

Custom notification text may assume one file, for example: "%%FileName%% can't be copied to USB". Once a single toast covers several files, text written that way may read oddly or name only one file, and the *Get Support* link can point users to helpdesk guidance after a multi-file block. That is a change to what users already see, so it is worth reviewing even though the roadmap describes no change to enforcement.

Microsoft has not stated whether the multiple-file layout needs any configuration; the roadmap says the policy tip "will now show" multiple files and their status. Plan on it appearing in existing device rules that show notifications, and check the wording before users raise tickets about it.

## Risk assessment

**Data exposure**
- No change: the roadmap describes what the notification shows, not which files Endpoint DLP reads or blocks.
- The custom hyperlink is a URL you choose; the policy reference says it must be a resolvable URL.

**Security & identity**
- The roadmap description concerns notification content; it does not describe sign-in, identity or permission changes.

**Autonomy & actions**
- No change: the block, block with override or audit action is set in the rule as before.

**Change & support**
- Text written for one file may mislead when several are listed. Which file name %%FileName%% returns in a multiple-file toast is not documented.
- The policy reference says only the policy tip from the highest priority, most restrictive rule is shown. When files in one action match different rules, expect users to see one rule's custom text.

## Cost and licensing

Endpoint DLP is listed as **Included** in Microsoft 365 E5/A5/G5, Microsoft Purview Suite/EDU/GOV/FLW and Microsoft Defender + Purview Suite FLW, and Microsoft 365 E5/A5/F5/G5 Information Protection & Governance, according to the [Microsoft Purview service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description). The service description publishes no separate meter for Endpoint DLP notifications. The indirect cost is admin time to rewrite and test custom notification text, and helpdesk time if users are confused. Licensing specific to the multiple-file notification is not yet published.

## Scope

- **Users:** people signed in to onboarded devices who are in a DLP policy's scope. The [Endpoint DLP overview](https://learn.microsoft.com/purview/endpoint-dlp-learn-about) says both the user and the device must be in the policy scope for enforcement.
- **Rules:** rules with user notifications turned on for endpoint devices. The custom title, content and *Get Support* hyperlink are described for rules whose location is Devices only.
- **Platforms:** the record lists Web. Learn documents the customised notification on Windows 10/11 devices.
- **Clouds:** GCC, GCC High and DoD, as the record lists them.
- **Rollout:** launched; target February CY2026.

## Governance guidance

### Before rollout
- List the device DLP rules that show policy tip notifications on endpoint devices, in the Microsoft Purview portal under Data loss prevention > Policies.

### At rollout
- Test on an onboarded Windows device by copying several matching files to a USB drive or network share, allowing at least an hour after any policy change for it to reach the device.
- Brief the helpdesk that one toast can now list several files with different outcomes.

### After rollout
- Review helpdesk tickets about DLP notifications and adjust wording where users misread which files were blocked.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a device DLP rule shows policy tip notifications to users on endpoint devices</strong><br><small class="controls__note">Turn User notifications on first. The cmdlet reference describes NotifyUserType as the notification type for the rule and does not mention endpoint devices. Security &amp; Compliance PowerShell only.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data loss prevention › Policies › policy › Edit policy › Customize advanced DLP rules › rule › User notifications › Endpoint devices › Show users a policy tip notification when an activity <a href="https://learn.microsoft.com/purview/endpoint-dlp-create-policy-auto-quarantine-for-onedrive" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-DlpComplianceRule -Identity &lt;rule name&gt; -NotifyUserType PolicyTip</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-dlpcompliancerule" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Tenant-wide switch for the multiple-file notification layout</strong><br><small>Tenant</small><br><small class="controls__note">Endpoint settings apply to all device DLP policies but list no option for how multiple files are shown in a notification.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

For rules whose location is Devices only, the [DLP policy reference](https://learn.microsoft.com/purview/dlp-policy-reference) documents the option to customise the notification title and content and add a *Get Support* hyperlink; Learn gives its character limits and tokens but not a step-by-step path to the option. Custom policy tips can be localised with Set-DlpComplianceRule -NotifyPolicyTipCustomTextTranslations. Only the policy tip from the highest priority, most restrictive rule is shown, so the custom text users see is decided by rule priority. Microsoft Learn documents no Endpoint DLP setting for the multiple-file notification layout itself at the time of writing (November 2026).

## Open questions

- Does the multiple-file toast always show the rule's custom title, content and *Get Support* link, and which file does %%FileName%% name when several files are involved? Watch the DLP policy reference.
- When files in one action match different rules, whose custom text and link appear?
- Does the multiple-file notification apply to macOS devices as well as Windows, given that the record lists only Web as the platform?
- Is a minimum Microsoft Defender antimalware client version needed on devices to show the new layout?
- Can an organisation keep the previous one-file-per-toast behaviour?

<!-- rationale
risk: Low. The roadmap item describes a change to what the policy tip shows when several files are involved, not to what Endpoint DLP blocks or audits.
cost: Low. Endpoint DLP is listed as included in Microsoft 365 E5/A5/G5 and the Purview suites; the only cost the sources show is admin time to review notification text.
impact: Medium. Users on onboarded devices who act on several sensitive files at once see a different notification; other users and admins see no change.
-->

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Governance controls: customisation path gap / absence: Learn gives notification character limits and tokens but not a step-by-step path to the customisation option. | Found: Set User notifications to On. ... Under Endpoint devices select Show users a policy tip notification when an activity is restricted.... ... Select Customize the notification. ... Enter ... in the Notification Title. ... Enter ... in the Notification Content. | Fix: Replace 'Learn gives its character limits and tokens but not a step-by-step path to the option' with 'The DLP policy reference gives its character limits and tokens'. This removes the incorrect general claim about Learn without adding another control. | Source: https://learn.microsoft.com/purview/dlp-create-policy-sharing-set-unsupported-files
- [unsupported, major] Open questions: previous notification behaviour / behaviour: The previous behaviour was one file per toast. | Found: Searched: "Endpoint DLP" "single" "toast" "previously"; read endpoint-dlp-learn-about-jit and the roadmap record. Single-file examples and present consolidation do not establish the historical one-file-per-toast behaviour. | Fix: Replace the final open question with 'Can an organisation disable the multiple-file notification layout?'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] What's changing: JIT background / behaviour: JIT protection documents a consolidated toast showing the final policy verdict for a multiple-file activity. | Found: This section describes the user experience with antimalware client version 4.18.25080 or later. ... In both cases, Endpoint DLP doesn't raise a JIT in progress toast. It only shows the final policy verdict in the consolidated toast. | Fix: Add 'for antimalware client version 4.18.25080 or later' to the JIT background sentence, retaining its attribution to https://learn.microsoft.com/purview/endpoint-dlp-learn-about-jit. | Source: https://learn.microsoft.com/purview/endpoint-dlp-learn-about-jit
- [unsupported, minor] rationale: impact / behaviour: Other users and administrators see no change. | Found: Searched: Endpoint DLP multiple files toast custom notification FileName layout configuration default NotifyUserType PolicyTip; read the roadmap, dlp-policy-reference and endpoint-dlp-learn-about-jit. No source states this complete exclusion of effects on other users and administrators. | Fix: Remove '; other users and admins see no change' from the impact rationale.
- [supported, minor] Governance guidance: At rollout / behaviour: Allow at least an hour after a policy change before testing on the device. | Found: Allow at least an hour for the new policy to be replicated and applied to the target Windows 10 computer. | Fix: Replace 'allowing at least an hour after any policy change for it to reach the device' with 'allowing about an hour for ordinary policy updates to synchronise across the service, or 24 hours for Authorized Groups changes'. The already-cited https://learn.microsoft.com/purview/endpoint-dlp-learn-about gives those timings and says evaluation is central rather than distributed to individual devices. | Source: https://learn.microsoft.com/purview/endpoint-dlp-create-policy-auto-quarantine-for-onedrive
- [contradicted, minor] Governance guidance: After rollout; controls table / consistency: The checklist tells administrators to adjust notification wording, but the controls table has no wording-customisation row. | Found: Review helpdesk tickets about DLP notifications and adjust wording where users misread which files were blocked. ... Controls: Whether a device DLP rule shows policy tip notifications; Tenant-wide switch for the multiple-file notification layout. | Fix: Replace the After rollout bullet with 'Review helpdesk tickets about DLP notifications to identify where users misread which files were blocked.' This removes the unrepresented configuration instruction without adding a row.
-->
