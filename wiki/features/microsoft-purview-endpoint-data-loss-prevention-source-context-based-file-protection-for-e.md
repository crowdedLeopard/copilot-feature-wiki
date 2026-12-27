---
title: "Microsoft Purview Endpoint DLP: source context based file protection"
slug: "microsoft-purview-endpoint-data-loss-prevention-source-context-based-file-protection-for-e"
roadmapId: 547835
topic: "governance"
products: ["Microsoft Purview"]
summary: "The roadmap lists Endpoint DLP protection of files by the website they were downloaded from or the app that created them as launched. Learn documents no rule condition, default or feature-specific licence for it yet."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "February CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft's Purview service description lists Endpoint Data Loss Prevention (DLP) as Included for Microsoft 365 E5/A5/G5, Microsoft Purview Suite/EDU/GOV/FLW and Microsoft Defender + Purview Suite FLW, and Microsoft 365 E5/A5/F5/G5 Information Protection & Governance. Nothing specific to this feature is published."
audiences: ["security","compliance"]
tags: ["purview","dlp","endpoint-dlp"]
sources:
  - title: "Microsoft 365 Roadmap 547835"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=547835"
    kind: "roadmap"
  - title: "Learn about Endpoint data loss prevention"
    url: "https://learn.microsoft.com/purview/endpoint-dlp-learn-about"
    kind: "learn"
  - title: "Data Loss Prevention policy reference"
    url: "https://learn.microsoft.com/purview/dlp-policy-reference"
    kind: "learn"
  - title: "Create and deploy data loss prevention policies"
    url: "https://learn.microsoft.com/purview/dlp-create-deploy-policy"
    kind: "learn"
  - title: "Microsoft Purview service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"
    kind: "learn"
  - title: "What's new in Microsoft Purview"
    url: "https://learn.microsoft.com/purview/whats-new"
    kind: "learn"
  - title: "Set-DlpComplianceRule"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-dlpcompliancerule"
    kind: "learn"
  - title: "Which users and devices an Endpoint DLP policy covers (today's alternative) (Microsoft Purview portal)"
    url: "https://learn.microsoft.com/purview/endpoint-dlp-create-policy-device-scoping"
    kind: "learn"
  - title: "Which users and devices an Endpoint DLP policy covers (today's alternative) (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-dlpcompliancepolicy"
    kind: "learn"
videos: []
related: ["endpoint-dlp","microsoft-purview-compliance-portal-endpoint-data-loss-prevention-endpoint-dlp-shows-full","role-groups"]
controls:
  - governs: "Rule condition or setting that protects files by the website or app they came from"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no such control at the time of writing (December 2026); the endpoint conditions list has no source-website or source-app condition."
  - governs: "Which users and devices an Endpoint DLP policy covers (today's alternative)"
    scope: "user"
    ui:
      surface: "Microsoft Purview portal"
      path: "Data loss prevention > Policies > Create policy > Enterprise applications & devices > Categories > Custom > Regulations > Custom policy > Admin units > Full directory > Devices > Edit > All users, groups, and adaptive scopes"
      docs: "https://learn.microsoft.com/purview/endpoint-dlp-create-policy-device-scoping"
    api:
      kind: "powershell"
      call: "Set-DlpCompliancePolicy -Identity <policy> -AddEndpointDlpLocation <users>"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-dlpcompliancepolicy"
    note: "Scopes the Devices location of a policy; does not apply source-based protection. Parameter needs the Compliance Administrator or Compliance Data Administrator role and EndpointDLPLocation set to All."
confidence: "low"
created: "2026-11-24"
updated: "2026-12-01"
roadmapModified: "2026-11-30T23:56:15"
changes:
  - date: "2026-11-24"
    note: "First briefing: roadmap-only item with no Learn page yet; controls, default and feature-specific licence are not yet documented."
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 38 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-24"
    note: "Corrected after the independent check: named the roles Microsoft documents for creating DLP policies, gave the full portal path for scoping a policy to devices, and removed two checklist items that had no controls row."
  - date: "2026-11-24"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 47 statements confirmed"
  - date: "2026-12-01"
    note: "Roadmap status moved from In development to Launched; Learn still documents no source-based condition, so the controls and licensing were re-checked and are unchanged."
  - date: "2026-12-01"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 47 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 51 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 54 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 54
  confirmed: 53
  unconfirmed: 0
  contradicted: 1
  attempts: 0
  hash: "add1a929dbde95f544e806b1353ff1a6"
---

## What's changing

The roadmap item says Endpoint data loss prevention (Endpoint DLP) can protect a file based on the website it was downloaded from or the app that created it. Its full description is one sentence: "Protect file based on the website the file is downloaded or the app the file is created." Microsoft Learn does not describe this capability at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description and nothing more.

Endpoint DLP is the part of Microsoft Purview Data Loss Prevention that extends activity monitoring and protection to Windows 10/11, macOS and certain Windows server versions once devices are onboarded to Microsoft Purview. The roadmap record lists the platform as Web and does not name Windows or macOS. Microsoft has not said which operating systems, browsers or apps the capability covers.

The record now gives status Launched, release phase General Availability and a target of February CY2026, for the Worldwide (Standard Multi-Tenant) cloud. The DLP policy reference still lists no endpoint rule condition based on where a file came from, so the record and Learn do not yet line up.

## Why it matters

Today's Endpoint DLP rule conditions describe a file's content, label, name, type, size and properties, plus one destination-based condition: **The user accessed a sensitive website from Microsoft Edge**. None describes where a file came from. A source view would let a policy treat files from an unsanctioned site, or created in an unapproved app, differently from the rest.

Microsoft has not stated what happens on arrival. No source says existing endpoint behaviour changes, so the wiki's view is that there is nothing to plan around until Microsoft documents the condition or setting. Security and compliance owners should check the policy editor and the Learn reference before planning policy changes around it.

## Risk assessment

**Data exposure**
- The roadmap item describes protecting files by source website or creating app. Microsoft has not said what the protection does (audit, block, label or encrypt), so the exposure it would close cannot be sized yet.
- Endpoint DLP reports and acts on devices onboarded to Microsoft Purview, so any source-based rule would reach those devices and no others.

**Security & identity**
- No identity or permission change is described. Microsoft documents DLP policy creation and deployment for the Compliance administrator, Compliance data administrator, Information Protection, Information Protection Admin and Security administrator role groups; no permission specific to source-context protection is published.

**Autonomy & actions**
- No autonomous behaviour is described. Whether the capability audits or can restrict file activity is not stated.

**Change & support**
- If the capability restricts activity, users on onboarded devices could meet new prompts or blocks once a policy uses it. Pilot any new rule in simulation mode, which the policy wizard offers as its default.
- The record says Launched while Learn documents no matching condition, so expect questions from administrators who read the roadmap before the documentation appears.

## Cost and licensing

Microsoft's Purview service description lists Endpoint Data Loss Prevention (DLP) as Included for Microsoft 365 E5/A5/G5, Microsoft Purview Suite/EDU/GOV/FLW and Microsoft Defender + Purview Suite FLW, and Microsoft 365 E5/A5/F5/G5 Information Protection & Governance.

No licence, add-on or meter specific to source context based file protection is published at the time of writing (December 2026). The known indirect cost is admin time to design and test rules and to handle the alerts they raise.

## Scope

The roadmap record lists the Worldwide (Standard Multi-Tenant) cloud, the Microsoft Purview product, release phase General Availability and platform Web. It lists no US Government clouds; absence from the record is not a statement that the feature is unavailable there.

Endpoint DLP policies apply to onboarded devices and can be scoped to users, groups and device groups through the **Devices** location. Which operating systems, browsers and apps the new capability covers, and how it rolled out, is not stated.

## Governance guidance

### Before rollout
- Review the Devices-location DLP policies you already run (Data loss prevention > Policies) so you know the baseline any source-based rule would add to.
- Confirm which users and device groups each Endpoint DLP policy covers, using the Devices location scope in the table below.

### At rollout
- Check the endpoint rule conditions in the policy editor for a source-website or source-app option before building policies, as none is documented now.
- Test any new rule in simulation mode on a pilot device group before widening scope.

### After rollout
- Record the licence the feature requires if Microsoft publishes one beyond Endpoint DLP, and update budget notes.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Rule condition or setting that protects files by the website or app they came from</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no such control at the time of writing (December 2026); the endpoint conditions list has no source-website or source-app condition.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users and devices an Endpoint DLP policy covers (today's alternative)</strong><br><small>User</small><br><small class="controls__note">Scopes the Devices location of a policy; does not apply source-based protection. Parameter needs the Compliance Administrator or Compliance Data Administrator role and EndpointDLPLocation set to All.</small></td><td data-label="Admin UI"><strong>Microsoft Purview portal</strong><br>Data loss prevention › Policies › Create policy › Enterprise applications &amp; devices › Categories › Custom › Regulations › Custom policy › Admin units › Full directory › Devices › Edit › All users, groups, and adaptive scopes <a href="https://learn.microsoft.com/purview/endpoint-dlp-create-policy-device-scoping" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-DlpCompliancePolicy -Identity &lt;policy&gt; -AddEndpointDlpLocation &lt;users&gt;</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-dlpcompliancepolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

No condition or setting for source context based file protection is documented, so the first row shows that gap. The documented control is the Devices location of a DLP policy, which decides which users and devices an Endpoint DLP policy covers; it is today's alternative and does not itself apply source-based protection.

The Set-DlpCompliancePolicy parameter -AddEndpointDlpLocation adds accounts to the included list where the EndpointDLPLocation parameter was given the value All, and requires the Compliance Administrator or Compliance Data Administrator role in Microsoft Entra ID.

## Open questions

- What does the capability do with a source match (audit, restrict, label or encrypt the file), and which rule condition or setting configures it? Watch the Microsoft Purview what's new page and the DLP policy reference.
- Which platforms does it cover? The roadmap record lists Web, while Endpoint DLP is documented for Windows, macOS and certain Windows server versions.
- Is it on, off or opt-in on arrival? Microsoft has not stated a default.
- Will Security & Compliance PowerShell gain a rule parameter for the source website or app, so policies can be scripted?
- Does it need anything beyond the Endpoint DLP licence listed in the Purview service description?

<!-- rationale
risk: Low. The roadmap item describes an added protection, and no source says existing endpoint behaviour changes. The default is not stated, so this rates today's behaviour continuing.
cost: Low. Microsoft's Purview service description lists Endpoint DLP as included in named licences; the known cost is admin time. A licence or meter specific to this feature is not yet published.
impact: Low. Security and compliance administrators are the ones who would notice; no source says users on onboarded devices see a change unless a policy is built to use it.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[1].ui; Governance controls table; Governance guidance: Before rollout / admin-path: The printed Microsoft Purview portal route reaches the Devices location's policy-scope page. | Found: Select Edit on the Devices location. Accept the default All users, groups, and adaptive scopes Select Specific devices and device groups and add the Finance Windows Device that you created. | Fix: Set controls[1].ui.path and the rendered route to 'Data loss prevention > Policies > Create policy > Enterprise applications & devices > Categories > Custom > Regulations > Custom policy > Admin units > Full directory > Devices > Edit > All users, groups, and adaptive scopes > Specific devices and device groups'. The cited page documents the final selector; the current route stops early on the correct scope page. | Source: https://learn.microsoft.com/purview/endpoint-dlp-create-policy-device-scoping
- [contradicted, minor] Governance guidance: At rollout / consistency: The checklist tells readers to configure simulation mode, but the controls table has no corresponding policy-state row. | Found: Test any new rule in simulation mode on a pilot device group before widening scope. / The table covers only the source-context condition gap and which users and devices an Endpoint DLP policy covers. | Fix: Remove the At rollout bullet 'Test any new rule in simulation mode on a pilot device group before widening scope.' It names a separate policy-state control with no controls-table row; do not add a row as part of this correction.
-->
