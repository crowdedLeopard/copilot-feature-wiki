---
title: "Microsoft Copilot app: Create module with Word, Excel and PowerPoint templates in GCC High"
slug: "m365-copilot-new-create-module-with-word-excel-and-ppt-templates"
roadmapId: 506847
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "GCC High users of the Microsoft Copilot app on the web get a Create module for opening Word, Excel and PowerPoint templates. Microsoft documents no switch for Create; AI features in it need a Microsoft 365 Copilot licence."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["GCC High"]
platforms: ["Web"]
targetDate: "November CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "user-opt-in"
action: "prepare"
licensing:
  model: "add-on"
  notes: "The Microsoft Copilot service description says AI-powered features in the Create module are only available with a Microsoft 365 Copilot license, an add-on plan. It does not say which licence covers opening a template without AI."
audiences: ["m365-admin","change-adoption"]
tags: ["copilot-create","microsoft-copilot-app","m365-copilot","word","excel","powerpoint","licensing","gcc-high"]
sources:
  - title: "Microsoft 365 Roadmap item 506847"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=506847"
    kind: "roadmap"
  - title: "Microsoft Copilot (service description)"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "Get started with Create in the Microsoft Copilot app"
    url: "https://support.microsoft.com/Microsoft-365-Copilot/get-started-with-create-in-the-microsoft-365-copilot-app"
    kind: "docs"
  - title: "Which users hold a Microsoft 365 Copilot licence, which the AI-powered features in Create require (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a Microsoft 365 Copilot licence, which the AI-powered features in Create require (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["m365-copilot-generative-ai-skills-for-create-in-m365-copilot-app-for-government-clouds","m365-copilot-copilot-chat-centered-experience-for-creating-new-documents-in-the-m365-copil","brand-kits","licensing","m365-copilot-app-navigation-pane-update"]
controls:
  - governs: "Whether the Create module is available, for the tenant or for chosen users"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn says built-in Create features aren't configured individually (December 2026)."
  - governs: "Which users hold a Microsoft 365 Copilot licence, which the AI-powered features in Create require"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Governs the AI-powered features in Create only; Microsoft has not said whether template access depends on this licence."
confidence: "medium"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-02-12T00:15:53"
changes:
  - date: "2026-12-05"
    note: "New briefing: Create module with Office templates in the Microsoft Copilot app for GCC High, launched; no per-feature admin switch documented."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 30 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-05"
    note: "Corrected: removed the claim that nothing is produced in Create until a user picks a template, since Create also starts from a text description; spelled out the full Billing > Licenses paths for checking, assigning and removing licences."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 32 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-05"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 32
  confirmed: 31
  unconfirmed: 0
  contradicted: 1
  attempts: 2
  hash: "584073ee6f7d1a5353a67859dfb1af88"
---

## What's changing

The Microsoft Copilot app gains a Create module from which users open Word, Excel and PowerPoint templates. The roadmap item describes it as a "New Create module within M365 Copilot App to access Word, Excel and PPT templates" and lists it for GCC High, on the web.

Microsoft Learn documents the Create module at the level of the app rather than the templates. The Microsoft Copilot service description lists Create as available in GCC High (and as not currently available in DoD), and says AI-powered features in the Search and Create modules are only available with a Microsoft 365 Copilot license. Microsoft's admin guidance for the app says built-in Create features aren't configured individually, so the module is there for app users to open when they choose. Microsoft Learn does not describe the template gallery itself, so what it offers is known only from the roadmap description.

The roadmap item's status is Launched, with a target of November CY2025 and a release phase of General Availability.

## Why it matters

For a GCC High tenant this is mostly a change for users and the help desk, not for security or spend. People who open the Copilot app on the web will find a new entry point for starting Office documents, and some will expect the AI-powered parts of Create to work for them; those need a Microsoft 365 Copilot licence, so users without one will see a different experience from licensed colleagues.

There is no per-feature switch to plan around: Microsoft says built-in Create features aren't configured individually. The decisions an administrator can take are who holds a Microsoft 365 Copilot licence and what to tell users about where new files from templates should be kept.

## Risk assessment

**Data exposure**
- No change described: the roadmap item describes access to Word, Excel and PowerPoint templates, not a new route to organisational data. Where documents started from a template are saved is not described on Microsoft Learn; see Open questions.

**Security & identity**
- No change described: the module sits inside the Microsoft Copilot app that users already sign in to.

**Autonomy & actions**
- AI-powered features in Create are only available to users with a Microsoft 365 Copilot licence, according to the service description. Licence assignment is therefore the control over who gets them (see the controls table).

**Change & support**
- Microsoft documents no setting to hide or turn off Create on its own, so the module appears for app users without an administrator choosing it. Expect questions from users who see AI options in Create that licensed colleagues have and they do not.

## Cost and licensing

- **Licence:** the [Microsoft Copilot service description](https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot) says AI-powered features in the Search and Create modules are only available with a Microsoft 365 Copilot license, and that Microsoft 365 Copilot is an add-on plan with specific licensing prerequisites. It does not say which licence covers opening a Word, Excel or PowerPoint template in Create without using AI.
- **Meter:** the service description names no meter for Create.
- **Indirect costs:** communication to app users and help-desk time explaining what licensed and unlicensed users see.
- **Not yet published:** whether template access in Create needs any licence beyond the one that gives the user the Microsoft Copilot app.

## Scope

- **Users:** users of the Microsoft Copilot app on the web, per the roadmap record. AI-powered features in Create need a Microsoft 365 Copilot licence.
- **Clouds:** the roadmap record lists GCC High. The service description lists Create as available in Commercial/Worldwide, GCC and GCCH, and as not currently available in DoD.
- **Platforms:** Web, per the roadmap record. The service description says the Microsoft Copilot app isn't available as a Mac desktop app for GCC/GCCH/DoD cloud environments.
- **Rollout:** status Launched, target November CY2025, General Availability.
- **Configuration:** none for Create itself; Microsoft says built-in Create features aren't configured individually.

## Governance guidance

### Before rollout
- Confirm which users hold a Microsoft 365 Copilot licence in Microsoft 365 admin center > Billing > Licenses > product, since only they get the AI-powered features in Create.
- Decide what to tell users about where to save documents started from Create templates.
- Brief the help desk that Create has no admin switch of its own and that AI options in it depend on the Microsoft 365 Copilot licence.

### At rollout
- Tell Copilot app users in GCC High that Create is the place to start Word, Excel and PowerPoint files from templates, and which features need a Microsoft 365 Copilot licence.
- Assign Microsoft 365 Copilot licences through Microsoft 365 admin center > Billing > Licenses > product > Assign licenses, remove them through Microsoft 365 admin center > Billing > Licenses > product > users or groups > Unassign licenses, or use Set-MgUserLicense, where the AI features in Create should reach different users.

### After rollout
- Track help-desk tickets about Create to see whether unlicensed users expect AI features there.
- Watch the Microsoft Copilot service description for changes to Create's availability or licensing in GCC High.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether the Create module is available, for the tenant or for chosen users</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn says built-in Create features aren't configured individually (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users hold a Microsoft 365 Copilot licence, which the AI-powered features in Create require</strong><br><small>User</small><br><small class="controls__note">Governs the AI-powered features in Create only; Microsoft has not said whether template access depends on this licence.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft's admin guidance for the Microsoft Copilot app says built-in Create features aren't configured individually, so the documented lever that bears on this feature is licence assignment, which governs the AI-powered features rather than the module itself. The same guidance says that to make organisation brand kits available in Create, an administrator sets up the applicable Cloud Policy; see [Configure brand kit governance and organizational assets](https://learn.microsoft.com/copilot/implement/configure-brand-kit-governance-organizational-assets) and the [brand kits concept page](/concepts/brand-kits/). Licence assignment is covered in more depth on the [licensing concept page](/concepts/licensing/).

## Open questions

- Where are Word, Excel and PowerPoint files started from a Create template saved, and do they land in the user's OneDrive? Watch the Microsoft Copilot app documentation.
- Does the template gallery in Create show organisation templates from a SharePoint organisation assets library, or only Microsoft's templates? Watch Microsoft Learn and Message center.
- Can users without a Microsoft 365 Copilot licence open templates in Create, and if so which licence covers it? Watch the Microsoft Copilot service description.
- Will Microsoft add a setting to hide Create for some users or groups? Watch the Configure Microsoft Copilot settings page.

<!-- rationale
risk: Low. The roadmap describes a place in the app to open Office templates, not new data access, and Microsoft limits the AI-powered features in Create to users with a Microsoft 365 Copilot licence.
cost: Low. The cost the sources show is communication and support time; the AI-powered features in Create need the Microsoft 365 Copilot add-on licence, which users must already hold to use them.
impact: Medium. Users of the Microsoft Copilot app on the web in GCC High see a new Create module; administrators see nothing new to configure.
-->

<!-- verifier-findings (2026-12-05, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[1].note; Cost and licensing: Not yet published; Open questions / absence: Microsoft has not said whether users without a Microsoft 365 Copilot licence can access templates in Create. | Found: Work or school accounts without a Microsoft Copilot license can still use Create, but quality and performance might vary with service availability. ... | Create from a template | Yes | Yes | | Fix: Replace the broad absence in the control note, licensing paragraph and open question with: 'Microsoft's Create support page says work or school accounts without a Microsoft Copilot license can still use Create and lists Create from a template as available. It does not separately describe entitlement for the GCC High Word, Excel and PowerPoint template gallery.' Cite https://support.microsoft.com/Microsoft-365-Copilot/get-started-with-create-in-the-microsoft-365-copilot-app. Keep the unresolved question limited to that specific gallery rather than all template access. | Source: https://support.microsoft.com/Microsoft-365-Copilot/get-started-with-create-in-the-microsoft-365-copilot-app
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] summary; licensing.notes; What's changing; Cost and licensing; controls[1].note; rationale: risk / licensing: The service description says AI-powered features in Search and Create are only available with a Microsoft 365 Copilot licence. | Found: AI-powered features in the Search and Create modules are only available with a Microsoft 365 Copilot license. | Fix: Keep this explicitly attributed to the service description and add: 'Microsoft's Create support page also says work or school accounts without a Microsoft Copilot license can still use Create, although quality and performance may vary with service availability. The two pages give different licensing guidance.' Cite https://support.microsoft.com/Microsoft-365-Copilot/get-started-with-create-in-the-microsoft-365-copilot-app. Qualify the repeated claims that licence assignment alone determines access to all AI options with this documented disagreement; do not infer a GCC High exception. | Source: https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot
- [supported, minor] Governance guidance: Before rollout / admin-path: Administrators can confirm which users hold a product licence through Billing > Licenses > product. | Found: Group-based assignments If a license is assigned to a group, the group name appears in the list instead of individual users. To see which users are receiving the license through that group, go to the Teams & groups > Active teams & groups page to view its members. | Fix: Replace the checklist sentence with: 'Confirm direct user and group licence assignments in Microsoft 365 admin center > Billing > Licenses > product. For a group assignment, view its members in Microsoft 365 admin center > Teams & groups > Active teams & groups.' The existing licence-assignment row remains; the cited page explains that group assignments do not list their individual users. | Source: https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users
-->
