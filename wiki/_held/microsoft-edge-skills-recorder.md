---
title: "Microsoft Edge: Skills Recorder turns a demonstrated browser workflow into a personal Copilot Cowork skill"
slug: "microsoft-edge-skills-recorder"
roadmapId: 582978
topic: "m365-copilot"
products: ["Microsoft Edge","Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft plans a Skills Recorder in Edge that turns a user's browser actions into a personal Copilot Cowork skill to run later. Preview is targeted for December CY2026. Review Cowork access, browser-use and site-list settings first."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "March CY2027"
previewDate: "December CY2026"
risk: "medium"
cost: "variable"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "mixed"
  notes: "Cowork needs a Microsoft 365 Copilot licence assigned to the user, and its use is billed in Copilot Credits through usage-based billing. Nothing specific to Skills Recorder is published."
audiences: ["m365-admin","security","finops"]
tags: ["cowork","microsoft-edge","skills","copilot-credits","spending-policies","edge-management-service","m365-copilot"]
sources:
  - title: "Manage local browser use for Copilot Cowork"
    url: "https://learn.microsoft.com/copilot/cowork/cowork-manage-local-browser"
    kind: "learn"
  - title: "Use the local browser with Copilot Cowork"
    url: "https://learn.microsoft.com/copilot/cowork/cowork-local-browser"
    kind: "learn"
  - title: "Manage Copilot Cowork for your organization"
    url: "https://learn.microsoft.com/copilot/cowork/cowork-admin-governance"
    kind: "learn"
  - title: "Determine access controls for Copilot Cowork"
    url: "https://learn.microsoft.com/copilot/cowork/cowork-access"
    kind: "learn"
  - title: "Customize Copilot Cowork"
    url: "https://learn.microsoft.com/copilot/cowork/cowork-customize"
    kind: "learn"
  - title: "Use Copilot Cowork"
    url: "https://learn.microsoft.com/copilot/cowork/use-cowork"
    kind: "learn"
  - title: "Get started with Copilot Cowork"
    url: "https://learn.microsoft.com/copilot/cowork/get-started"
    kind: "learn"
  - title: "Copilot Cowork common questions"
    url: "https://learn.microsoft.com/copilot/cowork/cowork-faq"
    kind: "learn"
  - title: "What's new in Copilot Cowork"
    url: "https://learn.microsoft.com/copilot/cowork/whats-new"
    kind: "learn"
  - title: "Manage plugins for Copilot Cowork"
    url: "https://learn.microsoft.com/copilot/cowork/cowork-manage-plugins"
    kind: "learn"
  - title: "Understand usage-based billing and cost management for Copilot Credits"
    url: "https://learn.microsoft.com/copilot/plan/usage-based-billing-overview-copilot-credits"
    kind: "learn"
  - title: "Set up usage-based billing for Copilot Credits"
    url: "https://learn.microsoft.com/copilot/implement/usage-based-billing-copilot-credits-setup"
    kind: "learn"
  - title: "Monitor Copilot Credit spending"
    url: "https://learn.microsoft.com/copilot/implement/usage-based-billing-copilot-credits-monitor-spending"
    kind: "learn"
  - title: "spendingPolicyServiceSetting resource type"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/resources/spendingpolicyservicesetting"
    kind: "learn"
  - title: "Microsoft Edge - Policies"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies"
    kind: "learn"
  - title: "Microsoft 365 Roadmap: Microsoft Edge: Skills Recorder"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=582978"
    kind: "roadmap"
  - title: "Which users can use Copilot Cowork, and so run any skill (Microsoft Graph)"
    url: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create"
    kind: "learn"
  - title: "Whether browser actions are permitted in the user's Edge profile, and whether the user can change it (Group Policy (Microsoft Edge administrative template))"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/copilotcoworktoolactionsenabled"
    kind: "learn"
  - title: "Which sites Cowork browser actions may use (API)"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/copilotbrowseruseallowlist"
    kind: "learn"
videos: []
related: ["spending-policies","copilot-credits","m365-copilot-copilot-cowork-access-business-applications-with-work-iq"]
controls:
  - governs: "Which users can use Copilot Cowork, and so run any skill"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cost Management > Configuration > + Add spending policy > Select agents and services > Cowork"
      docs: "https://learn.microsoft.com/copilot/cowork/cowork-admin-governance"
    api:
      kind: "graph"
      call: "POST /beta/copilot/costManagement/spendingPolicies/{id}/serviceSettings"
      docs: "https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create"
    note: "The request body sets serviceId (for example cowork) and state. Access is granted by any spending policy that selects Cowork; a low limit does not block access. Beta API."
  - governs: "Whether Cowork may use the local Edge browser, for all users or chosen users and groups"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Copilot > Cowork > Settings > Browser use in Microsoft Copilot > Allow Copilot experiences to use the local Microsoft Edge browser to perform tasks on behalf of users"
      docs: "https://learn.microsoft.com/copilot/cowork/cowork-manage-local-browser"
    api: null
    note: "Scope is set under Choose who can use browser access. Governs Cowork browser actions; not documented as covering recording."
  - governs: "Whether browser actions are permitted in the user's Edge profile, and whether the user can change it"
    scope: "user"
    ui:
      surface: "Group Policy (Microsoft Edge administrative template)"
      path: "Administrative Templates > Microsoft Edge > Allow Copilot to take browser actions on your behalf"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/copilotcoworktoolactionsenabled"
    api:
      kind: "other"
      call: "Registry SOFTWARE\\Policies\\Microsoft\\Edge, value CopilotCoworkToolActionsEnabled (REG_DWORD) = 0x00000000 to block or 0x00000001 to allow"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/copilotcoworktoolactionsenabled"
    note: "Policy CopilotCoworkToolActionsEnabled, Windows and macOS from Edge 152, per profile. Does not grant Cowork access or enable the tenant browser setting."
  - governs: "Which sites Cowork browser actions may use"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Microsoft Edge > Copilot > Copilot browser use > Configure > Allowed sites"
      docs: "https://learn.microsoft.com/copilot/cowork/cowork-manage-local-browser"
    api:
      kind: "other"
      call: "Registry SOFTWARE\\Policies\\Microsoft\\Edge\\CopilotBrowserUseAllowList\\1 = <URL pattern> (REG_SZ)"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-policies/copilotbrowseruseallowlist"
    note: "Edge 158 or later. Blocked sites sit beside Allowed sites (CopilotBrowserUseBlockList). A configured empty allow list allows no URLs. Restricts browser use; does not enable it."
  - governs: "Whether users can record skills with Skills Recorder in Edge"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting or Edge policy for Skills Recorder at the time of writing (December 2026)."
confidence: "medium"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2026-12-10T00:09:47"
changes:
  - date: "2026-12-10"
    note: "New briefing: Skills Recorder in Edge for Copilot Cowork, with the Cowork access, browser-use and Edge site-list controls that exist today."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 3 of 76 statements contradicted, 0 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-10"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 76
  confirmed: 73
  unconfirmed: 0
  contradicted: 3
  attempts: 1
  hash: "066cc5078f2caedc2023b0a37e31e179"
---

## What's changing

Microsoft plans a Skills Recorder in Microsoft Edge: a user demonstrates a repeatable browser workflow, and the recorder turns those actions into a reusable personal skill for Copilot Cowork. The roadmap item says the user can review and save the skill, then ask Cowork to run it later.

Microsoft Learn does not describe Skills Recorder yet (December 2026), so what follows about its behaviour is the roadmap's description. Learn does document the two things it builds on. Cowork skills are reusable instructions that users create in a guided conversation or upload, and Cowork saves a skill built in chat as a `SKILL.md` file in the user's OneDrive. Separately, Cowork can already carry out web tasks in a hidden Microsoft Edge tab on the user's device, using the sites the user is signed in to.

The roadmap item is **In development**, with preview targeted for **December CY2026** and general availability for **March CY2027**. It lists Microsoft Edge and Microsoft Copilot (Microsoft 365), the Web platform and the Worldwide (Standard Multi-Tenant) cloud. Microsoft has not stated whether the recorder is on by default.

## Why it matters

The ways to create a Cowork skill that Learn documents are a guided conversation, a request in chat or an uploaded file. A recorder that captures clicks and page steps in Edge makes it much easier for any Cowork user to automate a web process, including processes on line-of-business sites that hold customer or financial data. Microsoft's own FAQ says it does not validate custom skills created by users, and users can share skills they created with specific people in the organisation, so a recorded workflow can travel further than the person who made it.

Microsoft has not stated what happens on arrival. No source says existing behaviour changes, so the decision now is whether the Cowork and browser-use settings you already have give the scope you want when recorded skills arrive: who can use Cowork, who can let Cowork drive Edge, and which sites it may act on.

## Risk assessment

**Data exposure**
- Cowork's browser use works in the user's own copy of Edge with their existing single sign-on, cookies and sessions, and Microsoft says credentials, cookies and session tokens stay on the device. What a recording captures, such as values typed into forms, and where the recorded skill is stored, is not yet documented.
- A skill the user shares goes to the specific people they choose. Microsoft Learn documents no admin setting that limits sharing of user-created skills at the time of writing (December 2026).

**Security & identity**
- Browser tasks inherit the restrictions already enforced on the user: web filtering, Conditional Access, browser-management policy and Microsoft Purview data loss prevention (DLP). A recorded skill replayed by Cowork acts with the user's reach, so a workflow recorded by a privileged user carries that user's access.
- Microsoft does not validate custom skills created by users; treat recorded skills like any other user-written automation.

**Autonomy & actions**
- When Cowork runs a browser task, it shows an approval card for actions that submit personal data or are otherwise sensitive or consequential. Whether a replayed recorded skill follows the same approvals is not yet documented.
- The browser-use site lists (`CopilotBrowserUseAllowList`, `CopilotBrowserUseBlockList`) restrict the URLs where Cowork can act, separately from ordinary browsing.

**Change & support**
- Browser use needs Edge 152.0.4191.53 or later as the recommended minimum, signed in with the same work account; site lists need Edge 158. Expect support calls from users whose recorded skills fail on unsupported Edge versions, InPrivate windows or blocked sites.

## Cost and licensing

**Licence.** The Get started with Copilot Cowork page lists an active Microsoft 365 Copilot licence as a prerequisite, and usage-based and Cowork billing must be enabled. The usage-based billing overview lists "Cowork (Copilot license required)" among the services it manages.

**Meter.** Cowork uses usage-based billing in Copilot Credits. Microsoft's admin guide says model responses, tool and skill calls, image generation and browser tasks count toward the organisation's consumption, and usage appears in the Microsoft 365 admin center under **Copilot > Cost Management**. Running a recorded skill is a Cowork task, so plan for it to draw on the same meter. See [/concepts/copilot-credits/](/concepts/copilot-credits/).

**Limits.** Spending policies set per-user and per-group credit limits, but Microsoft describes them as a spending safeguard, not a real-time access gate: enforcement is evaluated asynchronously, so a user may start tasks after reaching a limit. When prepaid credits for the billing subscription run out, usage continues on a pay-as-you-go basis.

**Not yet published.** A credit rate or separate charge for recording a skill in Edge.

## Scope

- **Users:** people with access to Cowork, which is granted by being in the scope of a spending policy that selects Cowork, and who hold a Microsoft 365 Copilot licence.
- **Platforms and clouds:** the roadmap lists Web and Worldwide (Standard Multi-Tenant). Cowork's browser use runs in Cowork on the web in Microsoft Edge, not in the Copilot desktop app or on mobile.
- **Prerequisites for browser use:** the tenant browser setting, the user's Edge preference (or the `CopilotCoworkToolActionsEnabled` policy), and Edge signed in with the same work account.
- **Rollout:** preview targeted for December CY2026, general availability for March CY2027. Whether the preview is limited to the Frontier program is not stated.

## Governance guidance

### Before rollout
- Check which spending policies select Cowork under Copilot > Cost Management > Configuration, since any user in their scope can use Cowork and so could use recorded skills.
- Decide who may let Cowork drive Edge, and set the tenant browser permission to All users or Specific users and groups.
- Set `CopilotCoworkToolActionsEnabled` for managed Edge profiles if users should not choose the browser-action preference themselves.
- Define the sites Cowork may act on with the Copilot browser use allowed and blocked site lists, remembering that a configured empty allow list blocks all sites.

### At rollout
- Tell Cowork users that Microsoft does not validate custom skills, and that shared skills go to everyone they name.
- Confirm managed devices run Edge 152 or later for browser actions and Edge 158 or later where site lists are set.
- Watch the Microsoft 365 Copilot release notes and the What's new in Copilot Cowork page for the recorder's own admin settings.

### After rollout
- Review Copilot Credit use for Cowork in the Agents and services view of Cost Management and adjust spending policy limits.
- Review blocked browser tasks reported by users against the site lists and DLP policies before widening either.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which users can use Copilot Cowork, and so run any skill</strong><br><small>User</small><br><small class="controls__note">The request body sets serviceId (for example cowork) and state. Access is granted by any spending policy that selects Cowork; a low limit does not block access. Beta API.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cost Management › Configuration › + Add spending policy › Select agents and services › Cowork <a href="https://learn.microsoft.com/copilot/cowork/cowork-admin-governance" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /beta/copilot/costManagement/spendingPolicies/{id}/serviceSettings</code> <a href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicyservicesetting-create" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Cowork may use the local Edge browser, for all users or chosen users and groups</strong><br><small>Tenant</small><br><small class="controls__note">Scope is set under Choose who can use browser access. Governs Cowork browser actions; not documented as covering recording.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Copilot › Cowork › Settings › Browser use in Microsoft Copilot › Allow Copilot experiences to use the local Microsoft Edge browser to perform tasks on behalf of users <a href="https://learn.microsoft.com/copilot/cowork/cowork-manage-local-browser" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether browser actions are permitted in the user's Edge profile, and whether the user can change it</strong><br><small>User</small><br><small class="controls__note">Policy CopilotCoworkToolActionsEnabled, Windows and macOS from Edge 152, per profile. Does not grant Cowork access or enable the tenant browser setting.</small></td><td data-label="Admin UI"><strong>Group Policy (Microsoft Edge administrative template)</strong><br>Administrative Templates › Microsoft Edge › Allow Copilot to take browser actions on your behalf <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/copilotcoworktoolactionsenabled" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry SOFTWARE\Policies\Microsoft\Edge, value CopilotCoworkToolActionsEnabled (REG_DWORD) = 0x00000000 to block or 0x00000001 to allow</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/copilotcoworktoolactionsenabled" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Which sites Cowork browser actions may use</strong><br><small>User</small><br><small class="controls__note">Edge 158 or later. Blocked sites sit beside Allowed sites (CopilotBrowserUseBlockList). A configured empty allow list allows no URLs. Restricts browser use; does not enable it.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Microsoft Edge › Copilot › Copilot browser use › Configure › Allowed sites <a href="https://learn.microsoft.com/copilot/cowork/cowork-manage-local-browser" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry SOFTWARE\Policies\Microsoft\Edge\CopilotBrowserUseAllowList\1 = &lt;URL pattern&gt; (REG_SZ)</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-policies/copilotbrowseruseallowlist" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether users can record skills with Skills Recorder in Edge</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting or Edge policy for Skills Recorder at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

No control specific to Skills Recorder is documented. The rows below govern Cowork and its local browser use, which the roadmap says recorded skills feed; Microsoft has not said whether recording itself is subject to the browser-use settings. Browser use needs all of Cowork access, the tenant browser permission and a permitted Edge preference; site lists restrict it further but do not enable it. A spending policy is an access control: a low credit limit does not remove access, so remove users from every policy that selects Cowork to stop them using it. Managing Cowork plugins needs a tenant administrator or the Copilot administrator role. Each browser task Cowork starts is recorded in the unified audit log alongside other Cowork activity.

## Open questions

- Is Skills Recorder covered by the tenant browser permission and `CopilotCoworkToolActionsEnabled`, or will it get its own Edge policy or admin setting? Watch the Edge policy reference and the Manage local browser use page.
- What does a recording capture: page content, typed values, credentials entered during the demonstration? Watch the Cowork documentation for a Skills Recorder page.
- Where is a recorded skill stored, and does it count toward the user's custom skills like a skill built in chat?
- Does a recorded skill replayed by Cowork show the same approval cards as other browser tasks?
- Will the preview in December CY2026 be limited to the Frontier program, and is it on for Cowork users by default?

<!-- rationale
risk: Medium. A recorded skill lets Cowork repeat a browser workflow, and Cowork's browser use runs under the user's own Edge sign-ins. Cowork access and browser-use controls exist, but Microsoft has not documented how they apply to recording.
cost: Variable. Cowork is billed in Copilot Credits under usage-based billing, and skill calls and browser tasks count toward consumption. Microsoft has published no rate specific to Skills Recorder.
impact: Low. The roadmap describes a personal skill that a user records by choice, so only Cowork users who decide to demonstrate a workflow in Edge notice it.
-->

<!-- verifier-findings (2026-12-10, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Risk assessment: Security & identity / behaviour: A workflow recorded by a privileged user carries that user's access. | Found: The sites Cowork visits and the actions it takes are scoped to your identity and your device. Existing Microsoft Entra sign-in, Conditional Access, and Microsoft Purview policies apply unchanged. | Fix: Replace 'A recorded skill replayed by Cowork acts with the user's reach, so a workflow recorded by a privileged user carries that user's access.' with 'Cowork browser tasks use the permissions of the user running Cowork.' The documentation describes the running user's identity, not privileges carried by the recording's creator. | Source: https://learn.microsoft.com/copilot/cowork/cowork-local-browser
- [contradicted, blocker] Risk assessment: Autonomy & actions; Open questions / absence: Whether a recorded skill replayed through Cowork follows the browser action approvals is not documented. | Found: Browser actions still use the user's permissions and the applicable action approvals. | Fix: Remove 'Whether a replayed recorded skill follows the same approvals is not yet documented.' and the Open questions bullet 'Does a recorded skill replayed by Cowork show the same approval cards as other browser tasks?' Keep the preceding documented browser-action approval rule. The rule covers Cowork browser actions regardless of the instructions that initiate them. | Source: https://learn.microsoft.com/copilot/cowork/cowork-manage-local-browser
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters; Risk assessment: Security & identity; Governance guidance: At rollout / behaviour: Microsoft's FAQ says Microsoft does not validate custom skills created by users. | Found: Microsoft doesn't validate custom skills created by users. Review custom skill outputs carefully. | Fix: After the FAQ attribution, add: 'The Use Copilot Cowork page also says Cowork automatically evaluates a skill when it is created, updated or validated and returns a quality report (https://learn.microsoft.com/copilot/cowork/use-cowork#cowork-skills).' Keep the advice to review custom skills. | Source: https://learn.microsoft.com/copilot/cowork/cowork-faq
- [supported, minor] Scope: Platforms and clouds / availability: Cowork's local-browser documentation supports browser use on the web in Edge, not in the desktop app or on mobile. | Found: You're using Cowork in a browser. This feature isn't currently supported in the desktop app or on mobile. | Fix: Attribute the existing sentence to the local-browser guide and append: 'The CopilotCoworkToolActionsEnabled policy reference separately describes Copilot working in the desktop app's built-in browser (https://learn.microsoft.com/deployedge/microsoft-edge-policies/copilotcoworktoolactionsenabled); the two pages describe different desktop support.' | Source: https://learn.microsoft.com/copilot/cowork/cowork-local-browser
- [supported, minor] controls[0].ui; Governance controls table / admin-path: The Cowork spending-policy UI is at Copilot > Cost Management > Configuration > + Add spending policy > Select agents and services > Cowork. | Found: go to Copilot > Cost Management > Configuration and select + Add spending policy. ... On the Scope user and group step, choose Specific groups ... On the Select agents and services step, select Cowork. | Fix: Include the intervening scope step: 'Copilot > Cost Management > Configuration > + Add spending policy > Scope user and group > Specific groups > group > Select agents and services > Cowork'. This is the cited guide's documented security-group route; omitting the target-scope selection is not a blocker. | Source: https://learn.microsoft.com/copilot/cowork/cowork-admin-governance
- [contradicted, minor] Governance guidance: After rollout; Governance controls table / consistency: The governance checklist asks readers to review consumption and DLP policies without corresponding control rows. | Found: 'Review Copilot Credit use ... in the Agents and services view' and 'Review ... DLP policies before widening either' have no monitoring or DLP row; the table lists Cowork access, tenant browser permission, Edge policy, site lists and the recorder gap. | Fix: The After rollout consumption-monitoring step and the DLP-policy review portion of the following step have no corresponding row. Remove those checklist instructions in this correction; keep the site-list review, which has a row. Do not add new control rows.
-->
