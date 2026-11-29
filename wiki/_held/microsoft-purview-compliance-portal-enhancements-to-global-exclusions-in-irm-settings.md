---
title: "Microsoft Purview Insider Risk Management: changes to how global exclusions match email, file paths and domains"
slug: "microsoft-purview-compliance-portal-enhancements-to-global-exclusions-in-irm-settings"
roadmapId: 486826
topic: "governance"
products: ["Microsoft Purview"]
summary: "Insider Risk Management global exclusions change: keyword exclusions for email and file paths match differently, and file path and domain exclusions reach removable media and browsing. Admins should recheck their exclusion lists."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "June CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Insider Risk Management is included in Microsoft 365 E5/A5/G5, Microsoft Purview Suite and the other plans the Microsoft Purview service description lists. No licence or charge specific to global exclusions is published."
audiences: ["security","compliance"]
tags: ["insider-risk-management","purview","domain-exclusion","role-groups","gcc","gcc-high","dod"]
sources:
  - title: "Set up global exclusions for Insider Risk Management policies"
    url: "https://learn.microsoft.com/purview/insider-risk-management-settings-global-exclusions"
    kind: "learn"
  - title: "Assign permissions in Insider Risk Management"
    url: "https://learn.microsoft.com/purview/insider-risk-management-permissions"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "Get started with Insider Risk Management"
    url: "https://learn.microsoft.com/purview/insider-risk-management-configure"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 486826"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=486826"
    kind: "roadmap"
  - title: "Who can configure Insider Risk Management policies and settings, including global exclusions (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    kind: "learn"
videos: []
related: ["insider-risk-management","role-groups","microsoft-purview-compliance-portal-enhancements-to-variant-limits-and-detection-groups"]
controls:
  - governs: "Which keywords exclude files, file paths and email subjects from IRM risk scoring"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Insider Risk Management > Insider risk settings > Global exclusions > Keywords > Individual keywords > Exclude these keywords"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-settings-global-exclusions"
    api: null
    note: "Up to 500 keywords. Applies to all IRM policies. The roadmap says matching now covers source and target paths and requires all email attachments to match."
  - governs: "Which file paths, now including removable media on the roadmap's description, are excluded from scoring"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Insider Risk Management > Insider risk settings > Global exclusions > File paths > Individual file paths > Add file paths to exclude"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-settings-global-exclusions"
    api: null
    note: "Up to 500 file paths. Default exclusions cover the AppData folders and can be cleared."
  - governs: "Which domains, now including browsing indicators on the roadmap's description, are excluded from scoring"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Insider Risk Management > Insider risk settings > Global exclusions > Domains > Individual domains > Add domains"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-settings-global-exclusions"
    api: null
    note: "Wildcards match one subdomain level unless Include multi-level subdomains is selected."
  - governs: "Whether the sender's email signature images are excluded from scoring"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Insider Risk Management > Insider risk settings > Global exclusions > Email signature attachments > Ignore email signature attachments (preview)"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-settings-global-exclusions"
    api: null
    note: "Preview. Excludes only the sender's signature attachment; signatures of people on To, CC or BCC are still scored."
  - governs: "Who can configure Insider Risk Management policies and settings, including global exclusions"
    scope: "tenant"
    ui:
      surface: "Microsoft Purview portal"
      path: "Settings > Roles and groups > Roles groups > Insider Risk Management > Edit > Choose users"
      docs: "https://learn.microsoft.com/purview/insider-risk-management-permissions"
    api:
      kind: "powershell"
      call: "Add-RoleGroupMember -Identity \"Insider Risk Management\" -Member \"<user-UPN>\""
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember"
    note: "Insider Risk Management Admins also has Configure policies and settings. Permissions can take up to 30 minutes to apply."
confidence: "medium"
created: "2026-11-29"
updated: "2026-11-29"
roadmapModified: "2026-04-08T23:00:03"
changes:
  - date: "2026-11-29"
    note: "New briefing on the launched changes to Insider Risk Management global exclusions, with the portal paths for each exclusion type and who can change them."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 60 statements contradicted, 3 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 60
  confirmed: 54
  unconfirmed: 3
  contradicted: 3
  attempts: 1
  hash: "d6d94a015a3c419066e5fd86318857b6"
---

## What's changing

Microsoft has changed how the **Global exclusions** setting in Microsoft Purview Insider Risk Management (IRM) decides what to leave out of risk scoring. The roadmap item lists four changes, made to reduce alert noise:

- **Email keyword logic.** An email is excluded from scoring only when all of its attachments match the keyword exclusions, or when its subject matches them. The roadmap gives the reason: email signatures commonly contain the keyword "image".
- **Source and target paths.** For signals such as a file copied to removable media, keyword exclusions apply to both the source and the target file path.
- **Removable media paths.** File path exclusions are supported for removable media.
- **Browsing indicators.** Domain exclusions are supported for browsing indicators.

The [global exclusions page](https://learn.microsoft.com/purview/insider-risk-management-settings-global-exclusions) on Microsoft Learn documents the keyword, file path and domain exclusion settings, but does not yet spell out these four changes, so what is said here about the new behaviour is the roadmap's description. The page says keyword exclusions cover keywords in file names, file paths or email subject lines, up to 500 keywords; file path exclusions take network share or device paths, up to 500; and domain exclusions cover email sent to, items shared with and files uploaded to external domains.

The roadmap record lists the item as Launched, General Availability, with a target of June CY2025, for the GCC, GCC High and DoD clouds, on the web.

## Why it matters

Global exclusions apply to every IRM policy, so a change to how they match changes what every policy scores. Two of the changes work in opposite directions on lists an administrator has already built. The email change narrows keyword exclusions: an email whose signature image matched an excluded keyword, but which also carries other attachments, is scored. The path change widens them: a keyword that appears in a removable-media destination path now excludes that copy as well. Microsoft has not stated whether these changes needed any action to take effect, or whether the earlier matching can be kept.

The practical effect is on alert volume and blind spots, not on data. Expect a different mix of email and USB alerts against existing lists, and treat the new removable media and browsing exclusions as a way to suppress whole categories of activity, which IRM role group members can now do for every user in scope.

## Risk assessment

**Data exposure**
- Exclusions remove activity from scoring, and the roadmap describes no new data collection. The exposure is missed detection. A file path exclusion that matches a removable-media path, or a domain exclusion applied to browsing indicators, means activity at those locations generates no alerts.

**Security & identity**
- Global exclusions are part of IRM settings. The permissions page gives *Configure policies and settings* to the *Insider Risk Management* and *Insider Risk Management Admins* role groups, and lists *Configure global settings* as unrestricted for those two groups when admin units are in use. Any member can therefore add an exclusion that affects every user in scope.

**Autonomy & actions**
- No change: exclusions take no action on users or content.

**Change & support**
- Keyword lists tuned for the earlier email behaviour may now let more email through to scoring, raising alert volume for the *Sending email with attachments to recipients outside the organization* indicator. A separate setting, **Ignore email signature attachments (preview)**, targets signature images directly; the page says it excludes only the sender's signature attachment.
- Keywords that were safe for source paths can now silence removable-media alerts if they also occur in destination paths.

## Cost and licensing

**Licence.** The [Microsoft Purview service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description) lists Insider Risk Management as included in Microsoft 365 E5/A5/G5, Microsoft Purview Suite/EDU/GOV/FLW, Microsoft Defender + Purview Suite FLW, and Microsoft 365 E5/A5/F5/G5 Insider Risk Management. Global exclusions are a setting inside IRM.

**Meter.** The global exclusions page publishes no separate price or meter for exclusions.

**Indirect cost.** Admin and analyst time to review keyword, file path and domain exclusion lists against the new matching rules, and to absorb any change in alert volume.

## Scope

- **Who is affected:** users in scope of any IRM policy, since global exclusions apply across all policies; administrators and analysts in the IRM role groups see the effect.
- **Who configures it:** members of the *Insider Risk Management* or *Insider Risk Management Admins* role groups, or holders of the Global Administrator or Compliance Administrator roles, or the Organization Management or Compliance Administrator role groups, which the permissions page says have the same solution permissions as *Insider Risk Management Admins*.
- **Clouds:** the roadmap record lists GCC, GCC High and DoD.
- **Platform:** web (the Microsoft Purview portal).
- **Rollout:** Launched, General Availability; target June CY2025.

## Governance guidance

### Before rollout
- Record the current keyword, file path and domain exclusion lists from **Settings > Insider Risk Management > Insider risk settings > Global exclusions** so changes in alert volume can be traced back to them.
- Check each excluded keyword for whether it could also appear in a removable-media destination path, and remove or qualify it with the **Exclude the above keywords only if these terms aren't also present** field.
- Confirm who holds the *Insider Risk Management* and *Insider Risk Management Admins* role groups, since any member can add global exclusions.

### At rollout
- Compare email alert volume for the *Sending email with attachments to recipients outside the organization* indicator before and after, and decide whether to turn on **Ignore email signature attachments (preview)** instead of relying on keywords such as "image".
- Agree a rule with the security team for when a removable-media file path or a browsing domain may be excluded, and record who approved each entry.

### After rollout
- Review the global exclusion lists on a fixed schedule, removing entries that no longer reduce noise.
- Recheck the role group membership for IRM after staff changes, keeping at least one member in the built-in role group as the permissions page advises.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which keywords exclude files, file paths and email subjects from IRM risk scoring</strong><br><small>Tenant</small><br><small class="controls__note">Up to 500 keywords. Applies to all IRM policies. The roadmap says matching now covers source and target paths and requires all email attachments to match.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Insider Risk Management › Insider risk settings › Global exclusions › Keywords › Individual keywords › Exclude these keywords <a href="https://learn.microsoft.com/purview/insider-risk-management-settings-global-exclusions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which file paths, now including removable media on the roadmap's description, are excluded from scoring</strong><br><small>Tenant</small><br><small class="controls__note">Up to 500 file paths. Default exclusions cover the AppData folders and can be cleared.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Insider Risk Management › Insider risk settings › Global exclusions › File paths › Individual file paths › Add file paths to exclude <a href="https://learn.microsoft.com/purview/insider-risk-management-settings-global-exclusions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which domains, now including browsing indicators on the roadmap's description, are excluded from scoring</strong><br><small>Tenant</small><br><small class="controls__note">Wildcards match one subdomain level unless Include multi-level subdomains is selected.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Insider Risk Management › Insider risk settings › Global exclusions › Domains › Individual domains › Add domains <a href="https://learn.microsoft.com/purview/insider-risk-management-settings-global-exclusions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether the sender's email signature images are excluded from scoring</strong><br><small>Tenant</small><br><small class="controls__note">Preview. Excludes only the sender's signature attachment; signatures of people on To, CC or BCC are still scored.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Insider Risk Management › Insider risk settings › Global exclusions › Email signature attachments › Ignore email signature attachments (preview) <a href="https://learn.microsoft.com/purview/insider-risk-management-settings-global-exclusions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can configure Insider Risk Management policies and settings, including global exclusions</strong><br><small>Tenant</small><br><small class="controls__note">Insider Risk Management Admins also has Configure policies and settings. Permissions can take up to 30 minutes to apply.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Settings › Roles and groups › Roles groups › Insider Risk Management › Edit › Choose users <a href="https://learn.microsoft.com/purview/insider-risk-management-permissions" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Add-RoleGroupMember -Identity &quot;Insider Risk Management&quot; -Member &quot;&lt;user-UPN&gt;&quot;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/add-rolegroupmember" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

All exclusion settings sit under one tenant-wide **Global exclusions** page and apply to every IRM policy; each exclusion type can also take detection groups created in advance. On the roadmap's description, removable-media paths and browsing domains are added through the existing file path and domain settings. Microsoft Learn documents no PowerShell cmdlet or Microsoft Graph operation for IRM global exclusions at the time of writing (November 2026). Role group membership decides who can change the lists; when admin units are assigned, the permissions page lists global settings as unrestricted for both IRM configuring role groups.

## Open questions

- Does the new email keyword logic apply to keyword exclusions configured before the change, and can the earlier behaviour be restored? Watch the global exclusions page.
- Which browsing indicators do domain exclusions now cover?
- Do removable-media file path exclusions accept the same wildcard forms as device paths, and do they count against the 500-path limit?
- Is there, or will there be, a PowerShell or Graph interface for exporting and auditing global exclusion lists?

<!-- rationale
risk: Low. Exclusions only remove activity from risk scoring; the exposure is that a broad keyword or path now matching removable-media copies or browsing hides activity an analyst would want to see.
cost: Low. Insider Risk Management is included in the plans the Microsoft Purview service description lists, such as Microsoft 365 E5; the only new cost is admin time to review exclusion lists.
impact: Low. Only Insider Risk Management administrators and the analysts who triage its alerts notice the change, through which activities are scored and alerted.
-->

<!-- verifier-findings (2026-11-29, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Why it matters: first paragraph / behaviour: An email whose signature image matches an excluded keyword but which carries other attachments is scored. | Found: An email will be excluded from scoring only when all the attachments match the keyword exclusions or email subject matches the keyword exclusions. | Fix: Replace the sentence with: 'Under the roadmap's matching rule, a matching signature image alone does not exclude an email when another attachment does not match and the subject does not match the keyword exclusions.'
- [unsupported, major] Why it matters: first paragraph / behaviour: Previously, matching a signature image was sufficient to exclude an email, so the change narrows prior keyword exclusions. | Found: Searched: Insider Risk Management global exclusions email signature attachments detection groups previous keyword matching all attachments. Read roadmap, global exclusions and detection groups; no source states the former email keyword matching rule. | Fix: Remove 'Two of the changes work in opposite directions on lists an administrator has already built. The email change narrows keyword exclusions:' and retain only the corrected example of the roadmap's current matching rule. Neither source specifies the former email rule.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Exclusions take no action on users or content. | Found: Searched: Microsoft Purview Insider Risk Management global exclusions settings keywords file paths domains permissions licensing. Read global exclusions and IRM configure; neither explicitly guarantees no actions on users or content. | Fix: Replace 'No change: exclusions take no action on users or content.' with 'The documented purpose of global exclusions is to exclude items from IRM risk scoring.'
- [contradicted, blocker] Governance controls: first paragraph / applicability: Each exclusion type can take detection groups created in advance. | Found: Insider Risk Management currently supports seven detection types: Domains; File paths; File types; Keywords; Sensitive info types; SharePoint sites; Trainable classifiers. | Fix: Replace 'each exclusion type can also take detection groups created in advance' with 'the keyword, file path and domain exclusions can also use detection groups created in advance'. The existing global exclusions source documents these three group selectors; the email signature attachment setting is a switch, not a group selector. | Source: https://learn.microsoft.com/purview/insider-risk-management-settings-detection-groups
- [unsupported, blocker] rationale: cost / cost: The only new cost is administrator time to review exclusion lists. | Found: Searched: Microsoft Purview Insider Risk Management global exclusions licensing price meter charge. Opened global exclusions, service description, IRM configure and Purview billing models; none guarantees that admin time is the only new cost. | Fix: Replace the cost rationale with: 'Low. Insider Risk Management is included in the plans the Microsoft Purview service description lists, such as Microsoft 365 E5; reviewing exclusion lists is an indirect administrative cost, and Microsoft has not published a separate price or meter for these exclusions.'
- [contradicted, blocker] controls[0].note; rendered controls table / record: The roadmap requires all email attachments to match for exclusion. | Found: An email will be excluded from scoring only when all the attachments match the keyword exclusions or email subject matches the keyword exclusions. | Fix: Replace controls[0].note with: 'Up to 500 keywords. Applies to all IRM policies. The roadmap says matching now covers source and target paths; an email is excluded when all attachments match the keyword exclusions or its subject matches them.' Apply the same replacement to its rendered table note.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui / admin-path: The keyword control is at Microsoft Purview portal > Settings > Insider Risk Management > Insider risk settings > Global exclusions > Keywords > Individual keywords > Exclude these keywords. | Found: Under Insider risk settings, select Global exclusions. ... In the Type panel to the right, select Keywords. ... Individual keywords. To add keywords one at a time, enter a keyword in the Exclude these keywords field | Fix: Include the omitted Type panel heading: Settings > Insider Risk Management > Insider risk settings > Global exclusions > Type > Keywords > Individual keywords > Exclude these keywords. Keep Microsoft Purview portal as the surface and the existing docs URL. | Source: https://learn.microsoft.com/purview/insider-risk-management-settings-global-exclusions
- [supported, minor] controls[1].ui / admin-path: The file path control is at Microsoft Purview portal > Settings > Insider Risk Management > Insider risk settings > Global exclusions > File paths > Individual file paths > Add file paths to exclude. | Found: In the Type panel to the right, select File paths. ... Individual file paths. To add an individual file path, select Add file paths to exclude | Fix: Include the omitted Type panel heading: Settings > Insider Risk Management > Insider risk settings > Global exclusions > Type > File paths > Individual file paths > Add file paths to exclude. Keep Microsoft Purview portal as the surface and the existing docs URL. | Source: https://learn.microsoft.com/purview/insider-risk-management-settings-global-exclusions
- [supported, minor] controls[2].ui / admin-path: The domain control is at Microsoft Purview portal > Settings > Insider Risk Management > Insider risk settings > Global exclusions > Domains > Individual domains > Add domains. | Found: In the Type panel to the right, select Domains. ... Individual domains. To add domains one at a time: Select Add domains | Fix: Include the omitted Type panel heading: Settings > Insider Risk Management > Insider risk settings > Global exclusions > Type > Domains > Individual domains > Add domains. Keep Microsoft Purview portal as the surface and the existing docs URL. | Source: https://learn.microsoft.com/purview/insider-risk-management-settings-global-exclusions
- [supported, minor] controls[3].ui / admin-path: The signature control is at Microsoft Purview portal > Settings > Insider Risk Management > Insider risk settings > Global exclusions > Email signature attachments > Ignore email signature attachments (preview). | Found: In the Type panel to the right, select Email signature attachments. In the Ignore email signature attachments (preview) panel to the right, turn the setting On. | Fix: Include the omitted Type panel heading: Settings > Insider Risk Management > Insider risk settings > Global exclusions > Type > Email signature attachments > Ignore email signature attachments (preview). Keep Microsoft Purview portal as the surface and the existing docs URL. | Source: https://learn.microsoft.com/purview/insider-risk-management-settings-global-exclusions
-->
