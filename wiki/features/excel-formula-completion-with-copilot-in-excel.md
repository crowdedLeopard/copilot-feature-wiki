---
title: "Excel for the web: Copilot completes formulas as users type the equals sign"
slug: "excel-formula-completion-with-copilot-in-excel"
roadmapId: 496370
topic: "modern-work"
products: ["Excel"]
summary: "Copilot in Excel for the web suggests how to finish a formula once a user types '='. It is rolling out; Microsoft documents no switch for this feature alone, so tell formula-heavy teams to check suggestions before accepting them."
status: "rolling-out"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "September CY2025"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "mixed"
  notes: "Microsoft's support page says that to access Copilot in Excel you need an M365 Copilot (Basic) or M365 Copilot (Premium) label, and that a Microsoft Copilot licence adds advanced AI features in the spreadsheet. Which label formula completion needs is not yet published."
audiences: ["m365-admin","service-owner","change-adoption","end-user"]
tags: ["excel","m365-copilot","office-for-the-web","connected-experiences","licensing"]
sources:
  - title: "Microsoft 365 Roadmap 496370"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=496370"
    kind: "roadmap"
  - title: "How Copilot Chat works in Microsoft 365 apps"
    url: "https://support.microsoft.com/Microsoft-365-Copilot/how-copilot-chat-works-in-microsoft-365-apps"
    kind: "docs"
  - title: "Microsoft Copilot (service description)"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot"
    kind: "learn"
  - title: "Data, Privacy, and Security for Microsoft Copilot"
    url: "https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy"
    kind: "learn"
  - title: "Privacy controls available for Office products"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/products-versions-privacy-controls"
    kind: "learn"
  - title: "Turn off Copilot in Microsoft 365 apps"
    url: "https://support.microsoft.com/office/turn-off-copilot-in-microsoft-365-apps-bc7e530b-152d-4123-8e78-edc06f8b85f1"
    kind: "docs"
  - title: "Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/copilot/improve/release-notes"
    kind: "learn"
  - title: "2025 Microsoft 365 Copilot release notes"
    url: "https://learn.microsoft.com/copilot/improve/previous-year-release-notes"
    kind: "learn"
  - title: "Which users hold a Microsoft 365 Copilot licence (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Which users hold a Microsoft 365 Copilot licence (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["m365-copilot-agent-mode-in-excel","connected-experiences","licensing","m365-copilot-access-copilot-chat-in-your-m365-apps"]
controls:
  - governs: "Whether Copilot formula completion is available in Excel for the web"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft documents no tenant or per-user setting for this feature at the time of writing (December 2026)."
  - governs: "Which users hold a Microsoft 365 Copilot licence"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Users > Active users > user > Licenses and Apps > Licenses"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = \"<SkuId>\"} -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell"
    note: "Needs at least License or User Administrator. Governs Copilot features reserved for licence holders; whether formula completion is one is not published."
confidence: "low"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2026-02-03T00:15:51"
changes:
  - date: "2026-12-12"
    note: "New briefing: formula completion in Excel for the web, with its licensing labels and the controls Microsoft documents around it."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 42 statements not yet confirmed"
  - date: "2026-12-15"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 39 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 40 statements not yet confirmed"
  - date: "2026-12-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 41 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-29"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 41
  confirmed: 40
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "0f87f5c0822e4ae2aac8e2b3e63bef05"
---

## What's changing

Copilot in Excel for the web will suggest how to complete a formula as soon as a user types the '=' sign. The roadmap item describes context-based suggestions intended to speed up writing formulas.

Microsoft Learn and the Microsoft 365 Copilot release notes do not describe this feature at the time of writing (December 2026), so what this page says about its behaviour is the roadmap's description. Microsoft has not stated whether it is on for every eligible user on arrival, what context it reads to make a suggestion, or how a user accepts or dismisses one. The July 2025 release notes describe a related capability, in which typing '=' lets Copilot generate a formula from a natural-language request; Microsoft has not said how the two relate.

The roadmap record lists the item as **Rolling out**, release phase General Availability, on the Web platform, in the Worldwide (Standard Multi-Tenant) cloud, with a target of September CY2025. That target is more than a year past, so the rollout may already have reached your tenant. No Message center post was supplied for this item.

## Why it matters

Formula completion puts AI-generated logic into the cells people build reports and models from. A plausible but wrong completion (an off-by-one range, the wrong lookup column) is easy to accept and hard to spot later, so the clearest exposure is the accuracy of workbooks.

Microsoft has not stated what happens on arrival. If the feature reaches users without admin action, Excel for the web users will start seeing suggestions with no announcement from IT, and the help desk will get questions about what they are and how to stop them. Microsoft documents no admin setting for this feature alone, so communication is the practical lever.

## Risk assessment

**Data exposure**
- The roadmap says suggestions are context-based, but Microsoft has not described what context formula completion reads to build one. Confirm on the Learn page once one is published before telling users what it sees.

**Security & identity**
- No change documented: the roadmap item describes no new identity, permission or connection.

**Autonomy & actions**
- The roadmap describes suggestions, not edits made on the user's behalf. An accepted suggestion becomes an ordinary formula, so errors are carried into whatever reads the workbook.

**Change & support**
- The connected-experiences privacy control that removes Copilot from Excel is documented for Windows, Mac, iOS and Android, not the web, and Microsoft's support page on turning off Copilot, written for personal accounts, says Copilot can't be turned off in the web version of Excel. Expect help desk questions with no switch to offer.

## Cost and licensing

Microsoft's support article on Copilot Chat in Microsoft 365 apps says that to access Copilot in Excel you need an M365 Copilot (Basic) or M365 Copilot (Premium) label, and that a Microsoft Copilot licence adds access to advanced AI features in Excel directly in the spreadsheet. The Microsoft Copilot service description says Microsoft 365 Copilot is an add-on plan.

Which of those labels formula completion needs is not yet published: the service description's feature table does not list it. No meter or per-use charge is documented for it at the time of writing (December 2026). The indirect cost is user communication and help desk time.

## Scope

- **Platform:** Excel for the web, per the roadmap record.
- **Cloud:** Worldwide (Standard Multi-Tenant) per the roadmap record; no government cloud is listed.
- **Users:** people signed in to Excel for the web with a Copilot in Excel label (Basic or Premium); which label is required is not yet published.
- **Rollout:** status Rolling out, General Availability, target September CY2025.
- **Admin role:** assigning licences needs at least the License Administrator or User Administrator role.

## Governance guidance

### Before rollout
- Check which users hold a Microsoft 365 Copilot licence (Microsoft 365 admin center > Users > Active users), so you know who could see Copilot features reserved for licence holders.
- Tell finance, reporting and analyst teams that Excel for the web may suggest formula completions, and that each suggestion should be checked before it is accepted.
- Brief the help desk that Microsoft documents no admin switch for this feature, and that its support page says Copilot can't be turned off in the web version of Excel.

### At rollout
- Ask a pilot user in Excel for the web to confirm whether suggestions appear on typing '=' and how they are accepted, since Microsoft has not documented this.
- Record whether suggestions appear for users with only the M365 Copilot (Basic) label, to settle the licensing question for your tenant.

### After rollout
- Ask owners of critical workbooks to review formulas added since the rollout for errors that a suggestion may have introduced.
- Watch Message center and the Microsoft 365 Copilot release notes for a page or setting covering formula completion.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Copilot formula completion is available in Excel for the web</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft documents no tenant or per-user setting for this feature at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which users hold a Microsoft 365 Copilot licence</strong><br><small>User</small><br><small class="controls__note">Needs at least License or User Administrator. Governs Copilot features reserved for licence holders; whether formula completion is one is not published.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Users › Active users › user › Licenses and Apps › Licenses <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId $userUPN -AddLicenses @{SkuId = &quot;&lt;SkuId&gt;&quot;} -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft documents no setting that turns formula completion on or off at the time of writing (December 2026). The Copilot privacy page says that turning off connected experiences that analyse content removes Copilot features from Excel when running on Windows, Mac, iOS or Android devices; it does not list the web. The privacy controls page says that Office apps in web browsers support only the optional connected experiences control, configured through Cloud Policy, and Microsoft has not said whether formula completion is an optional connected experience.

Licence assignment decides who holds Microsoft 365 Copilot, but whether formula completion needs that licence or comes with the Basic label is not published, so removing a licence may not remove the feature. Assigning licences needs at least the License Administrator or User Administrator role.

## Open questions

- Is formula completion on by default for every eligible user of Excel for the web, and can an administrator turn it off for the tenant or for a group?
- Does formula completion need the M365 Copilot (Premium) label, or is it available with M365 Copilot (Basic)?
- What workbook content does Copilot read to build a completion, and is the request recorded as a Copilot interaction in Microsoft Purview Audit?
- Is formula completion treated as an optional connected experience, so that the Cloud Policy setting for optional connected experiences affects it?
- Will Microsoft publish a Learn or support page for the feature? Watch Message center and the Microsoft 365 Copilot release notes.

<!-- rationale
risk: Medium. AI-suggested formulas can enter workbooks, and the connected-experiences privacy control that removes Copilot from Excel is documented for Windows, Mac, iOS and Android, not for the web where this feature runs.
cost: Low. Copilot in Excel needs an M365 Copilot (Basic) or (Premium) label; which one formula completion needs is not yet published, and no meter is documented for it. The known cost is user communication.
impact: Medium. People who write formulas in Excel for the web, such as analysts and finance teams, see suggestions when they start a formula; other users are unlikely to notice.
-->

<!-- verifier-findings (2026-12-29, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: An accepted suggestion becomes an ordinary formula whose errors carry into whatever reads the workbook. | Found: Searched: "Excel" "formula completion" accepted stored formula; Copilot Excel formula completion. Read roadmap, current and 2025 release notes and generate-formulas support page; none specifies the stored result after accepting this completion feature. | Fix: Replace 'An accepted suggestion becomes an ordinary formula, so errors are carried into whatever reads the workbook' with 'Review suggested completions for errors before using them in critical workbooks.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Change & support; Governance guidance: Before rollout / applicability: Microsoft's personal-account support article says Copilot cannot be turned off in Excel for the web. | Found: The information in this article applies only when you're signed in to your Microsoft 365 apps with a Microsoft account. ... You can't turn off Copilot in the iOS, Android, or web versions of Word, Excel, or PowerPoint. | Fix: In Governance guidance > Before rollout, replace 'and that its support page says Copilot can't be turned off in the web version of Excel' with 'and that its support page for personal Microsoft accounts says Copilot cannot be turned off in Excel for the web; that page does not cover work or school accounts.' | Source: https://support.microsoft.com/office/turn-off-copilot-in-microsoft-365-apps-bc7e530b-152d-4123-8e78-edc06f8b85f1
- [supported, minor] Cost and licensing: add-on plan / licensing: The Microsoft Copilot service description describes Microsoft 365 Copilot as an add-on plan. | Found: Microsoft 365 Copilot is an add-on plan with specific licensing prerequisites. | Fix: Replace the sentence with 'The Microsoft Copilot service description describes Microsoft 365 Copilot as an add-on plan; Microsoft's licensing guidance also says it is available with Microsoft 365 E7.' Add https://learn.microsoft.com/copilot/plan/copilot-license-options to sources; it states 'Microsoft Copilot is available with Microsoft 365 E7 or as an add-on for eligible commercial, US Government, and education Microsoft 365 subscription plans.' | Source: https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot
- [supported, minor] front matter: licensing.model / licensing: The mixed model represents Basic access without the Copilot add-on and Premium add-on access, with formula-completion entitlement explicitly unresolved. | Found: Microsoft 365 Copilot (Basic) refers to users without the Copilot add-on license, but who have access to Copilot capabilities inside apps (for example, Word or Excel). ... Microsoft 365 Copilot (Premium) is the full add-on licensed experience | Fix: Add https://learn.microsoft.com/copilot/plan/copilot-overview to sources with the title 'Microsoft Copilot overview' to support the Basic versus add-on Premium distinction; retain the explicit uncertainty about formula completion. | Source: https://learn.microsoft.com/copilot/plan/copilot-overview
- [supported, minor] Governance guidance: Before rollout, licence-check bullet / admin-path: Microsoft 365 admin center > Users > Active users is the starting page for checking individual users' licences. | Found: In the admin center, go to the Users > Active users page. ... Select the row of the user ... In the right pane, select Licenses and Apps. ... Expand the Licenses section | Fix: Replace the parenthetical route with 'Microsoft 365 admin center > Users > Active users > user > Licenses and Apps > Licenses', matching controls[1].ui. | Source: https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users
-->
