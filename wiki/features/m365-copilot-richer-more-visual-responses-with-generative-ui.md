---
title: "Microsoft Copilot (Microsoft 365): generative UI for more visual and interactive responses"
slug: "m365-copilot-richer-more-visual-responses-with-generative-ui"
roadmapId: 581864
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft plans to give Copilot responses on desktop and web a more visual, interactive layout (generative UI), targeted for December CY2026. No admin setting is documented; prepare helpdesk and training for the new look."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop","Web"]
targetDate: "December CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "mixed"
  notes: "Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible commercial, US Government and education plans. Licensing specific to generative UI, including whether users without a Copilot licence get it, is not yet published."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["m365-copilot","copilot-chat","user-experience","licensing","adoption"]
sources:
  - title: "Microsoft 365 Roadmap: Richer, more visual responses with generative UI"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=581864"
    kind: "roadmap"
  - title: "What you need to use Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/copilot-license-options"
    kind: "learn"
  - title: "Configure Microsoft Copilot settings in the Microsoft 365 admin center"
    url: "https://learn.microsoft.com/copilot/implement/configure-copilot-admin-center"
    kind: "learn"
  - title: "copilotPolicySetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotpolicysetting"
    kind: "learn"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/microsoft-365/copilot/release-notes"
    kind: "learn"
  - title: "Which users hold a Microsoft Copilot licence, by product (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a Microsoft Copilot licence, by product (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["m365-copilot-app-blocks","m365-copilot-code-blocks-in-m365-copilot","m365-copilot-now-smarter-with-visuals-copilot-chat-leverages-embedded-images-for-richer-mo","licensing"]
controls:
  - governs: "Whether users get generative UI responses in Copilot (tenant-wide switch)"
    scope: "tenant"
    ui: null
    api: null
    note: "Not among the settings documented for Copilot > Settings or the Graph copilotPolicySetting API at the time of writing (December 2026)."
  - governs: "Which users hold a Microsoft Copilot licence, by product"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > product > Assign licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Governs the Microsoft Copilot licence, not generative UI; Microsoft has not said whether the feature depends on it. Needs at least License or User Administrator."
confidence: "low"
created: "2026-12-05"
updated: "2026-12-05"
roadmapModified: "2026-12-04T23:19:37"
changes:
  - date: "2026-12-05"
    note: "New briefing: generative UI for Copilot responses, targeted for December CY2026; no admin setting or feature-specific licensing documented yet."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 41 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 49 statements not yet confirmed"
  - date: "2026-12-27"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 46 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-27"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 46
  confirmed: 44
  unconfirmed: 2
  contradicted: 0
  attempts: 0
  hash: "144ca3a0c5bc1354c914235ff07b0ec2"
---

## What's changing

Microsoft plans to change how Copilot answers look: instead of mostly text, responses would use generated visual and interactive elements, which the roadmap calls generative UI. The roadmap item states the aim is "richer, more visual and interactive responses" that help users "explore information, make informed decisions, and take action with ease".

Microsoft Learn does not describe this feature yet at the time of writing (December 2026), so what follows about its behaviour is the roadmap's description. Microsoft has not said which visual elements Copilot will generate, what "take action" means in practice, whether the new layout replaces the current one or appears only for some prompts, or whether it is on by default.

The roadmap item (581864) lists the product as Microsoft Copilot (Microsoft 365), status In development, release phase General Availability, target December CY2026, on Desktop and Web, in the Worldwide (Standard Multi-Tenant) cloud. No Message Center post about the item has been supplied.

## Why it matters

This is a change to the screen most Copilot users look at every day, so the main effect is on support and adoption rather than on data or spend. Expect questions to the helpdesk when answers start to look different, and expect training material and screenshots of today's Copilot answers to go out of date.

Microsoft has not stated what happens on arrival: whether every user gets the new layout automatically, or whether it can be turned off. The open point for a service owner is the roadmap's phrase "take action": if interactive elements can start actions from within an answer, that is a change in what one click does, and it should be understood before users meet it.

## Risk assessment

**Data exposure**
- No new data source is named: the roadmap describes how responses are presented, not what Copilot reads. Microsoft has not described what data the interactive elements draw on, so confirm this once a Learn page or Message center post appears.

**Security & identity**
- No change described. The roadmap mentions no new sign-in, connection or permission.

**Autonomy & actions**
- The roadmap says the interface is designed to help users "take action with ease". Microsoft has not documented which actions, whether they need user confirmation, or whether they go beyond actions Copilot can already take. Treat this as the item to confirm before the rollout reaches users.

**Change & support**
- A new layout changes what users copy from, export and hear through a screen reader. Test these with a pilot group before updating user guidance.
- Microsoft Learn documents no admin setting for generative UI at the time of writing (December 2026), so communication is the main lever available today.

## Cost and licensing

**Licence.** The Microsoft Copilot licensing page states that "Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible commercial, US Government, and education Microsoft 365 subscription plans", and that "the Copilot experiences available to each user depend on the Microsoft 365 apps and services license" ([What you need to use Microsoft Copilot](https://learn.microsoft.com/copilot/plan/copilot-license-options)). Generative UI is a change to Copilot's own responses, so that requirement applies to licensed Copilot use.

**Not yet published.** Microsoft has not said whether generative UI also reaches users of Copilot Chat who hold no Microsoft Copilot licence, and has published no separate price or meter for it.

**Indirect costs.** Helpdesk briefing, updated training material and screenshots, and time to test the new layout with a pilot group.

## Scope

- **Users:** Copilot users on Desktop and Web, per the roadmap record. Which licence tiers are included is not yet published.
- **Clouds:** Worldwide (Standard Multi-Tenant) only on the roadmap record; US Government clouds are not listed.
- **Release:** General Availability, In development, target December CY2026.
- **Roles:** Assigning Microsoft Copilot licences needs at least the License Administrator or User Administrator role. No role specific to generative UI is documented.
- **Prerequisites:** None published for this feature.

## Governance guidance

### Before rollout
- Brief the helpdesk and Copilot champions that answers may soon include generated visual and interactive elements, so first tickets are recognised.
- List the training guides and screenshots of Copilot answers, so they can be refreshed once the new layout is visible.
- Check which users hold a Microsoft Copilot licence (Microsoft 365 admin center > Billing > Licenses), so you know who is likely to see licensed Copilot changes first; Microsoft has not said whether generative UI depends on that licence.
- Watch Message center for a post on roadmap item 581864 that states the default and any control.

### At rollout
- Test the new responses with a pilot group, including any interactive element that offers to take an action, and record what it does and whether it asks for confirmation.
- Check Copilot > Settings in the Microsoft 365 admin center for a new setting covering generative UI.
- Test copying and exporting a visual response, and check it with a screen reader.

### After rollout
- Review helpdesk tickets about Copilot responses for the first month and feed common questions into user guidance.
- Recheck the Graph copilotPolicySetting supported settings list for a generative UI setting if you script Copilot configuration.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users get generative UI responses in Copilot (tenant-wide switch)</strong><br><small>Tenant</small><br><small class="controls__note">Not among the settings documented for Copilot &gt; Settings or the Graph copilotPolicySetting API at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users hold a Microsoft Copilot licence, by product</strong><br><small>User</small><br><small class="controls__note">Governs the Microsoft Copilot licence, not generative UI; Microsoft has not said whether the feature depends on it. Needs at least License or User Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › product › Assign licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns generative UI on or off, either under Copilot > Settings in the Microsoft 365 admin center or among the settings the Microsoft Graph copilotPolicySetting API supports, at the time of writing (December 2026). The licence row governs access to Microsoft Copilot as a whole, not this feature: removing a licence removes the user's licensed Copilot experiences, and Microsoft has not said whether generative UI is limited to licensed users. Assigning licences needs at least the License Administrator or User Administrator role.

## Open questions

- Is generative UI on by default for all users, and will there be an admin or user setting to turn it off? Watch Message center and the Microsoft 365 Copilot release notes.
- Which users get it: Microsoft Copilot licence holders only, or also users of Copilot Chat without a licence?
- What does "take action" cover: can an interactive element start an action (send, create, update) from within a response, and does it ask the user to confirm?
- How do visual responses behave when copied, exported or read by assistive technology?
- Will the feature reach US Government clouds, which the roadmap record does not list?

<!-- rationale
risk: Low. The roadmap describes a change to how Copilot presents responses and names no new data source; what the interactive 'take action' parts can do is not yet documented.
cost: Low. The only known cost is admin and training time; Microsoft has not published licensing specific to generative UI beyond the Microsoft Copilot licence itself.
impact: Medium. Copilot users on desktop and web would see responses laid out differently; Microsoft has not said which users or licence tiers get it, or whether it is on by default.
-->

<!-- verifier-findings (2026-12-27, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] What's changing: first paragraph / behaviour: Existing Copilot responses are mostly text. | Found: Searched: Microsoft 365 Copilot responses mostly text most users every day. Read readiness and overview excerpts; searched Copilot release notes for inline images and answer cards. No mostly-text baseline is stated. | Fix: Replace the first sentence with 'Microsoft plans richer, more visual and interactive Copilot responses with generative UI, according to the roadmap item.'
- [unsupported, major] Why it matters: first paragraph / behaviour: Most Copilot users look at the response screen every day. | Found: Searched: Microsoft 365 Copilot responses mostly text most users every day. Read readiness and overview usage-report excerpts and searched release notes. Daily activity metrics do not establish that most users view this screen daily. | Fix: Replace 'This is a change to the screen most Copilot users look at every day' with 'This is a change to how Copilot responses are presented'.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Governance guidance: Before rollout, licence-inventory bullet / admin-path: Billing > Licenses in the Microsoft 365 admin center is where administrators check product licence assignments. | Found: In the admin center, go to the Billing > Licenses page. Select a product. If a license is assigned directly to a user, the user appears individually in the list of assignments for that product. | Fix: Replace 'Microsoft 365 admin center > Billing > Licenses' in the Before rollout licence-inventory bullet with 'Microsoft 365 admin center > Billing > Licenses > product'. | Source: https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users
- [supported, minor] Governance controls: closing paragraph / licensing: Removing a user's Microsoft Copilot licence removes their licensed Copilot access. | Found: Copilot is only available to users with a license assigned. If you remove the license from a user, the user loses access to Copilot. | Fix: Add https://learn.microsoft.com/compliance/anz/blueprint-copilot-reqconfig#license-assignment to sources for the statement about removing licensed Copilot access. | Source: https://learn.microsoft.com/compliance/anz/blueprint-copilot-reqconfig
-->
