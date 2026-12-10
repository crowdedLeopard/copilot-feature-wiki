---
title: "Viva Amplify: animated GIFs in campaign emails sent to Outlook"
slug: "microsoft-viva-viva-amplify-animated-gifs-in-email"
roadmapId: 481157
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Microsoft plans to let animated GIFs of limited size in Viva Amplify emails play as animations in Outlook. This is a cosmetic change for communicators and readers. No admin setting is documented, so the work is guidance and testing."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "April CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "The Viva Amplify service plans are enabled for licensed users of Microsoft Viva, Microsoft Viva Employee Communities & Communications, Microsoft Viva for Faculty and the Viva with Glint add-ons (Set up Microsoft Viva Amplify). Nothing specific to animated GIFs has been published."
audiences: ["service-owner","change-adoption","m365-admin"]
tags: ["viva-amplify","outlook"]
sources:
  - title: "Microsoft 365 Roadmap item 481157"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=481157"
    kind: "roadmap"
  - title: "Set up Microsoft Viva Amplify"
    url: "https://learn.microsoft.com/viva/amplify/set-up-viva-amplify"
    kind: "learn"
  - title: "Microsoft Viva - Feature access management using PowerShell"
    url: "https://learn.microsoft.com/viva/manage-access-policies"
    kind: "learn"
videos: []
related: []
controls:
  - governs: "Whether animated GIFs can be used in Viva Amplify email"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no switch for this feature at the time of writing (December 2026)."
  - governs: "Who can create Viva Amplify campaigns, and therefore send Amplify email"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Setup > Featured collections > Microsoft Viva > Viva Amplify > Setup and management > Manage campaign settings > Only selected people or security groups"
      docs: "https://learn.microsoft.com/viva/amplify/set-up-viva-amplify"
    api: null
    note: "Requires the SharePoint admin role. Default is everyone in the organisation. Limits who can send Amplify email, not GIFs specifically."
confidence: "low"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2025-03-05T23:30:41"
changes:
  - date: "2026-12-10"
    note: "New briefing on the planned support for animated GIFs in Viva Amplify email, which Microsoft Learn does not yet document."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 42 statements contradicted, 5 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-10"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 42
  confirmed: 36
  unconfirmed: 5
  contradicted: 1
  attempts: 1
  hash: "c52298b48665a97b3f2dcc1cebe8f10c"
---

## What's changing

Microsoft plans to make animated GIFs play as animations in emails written in Viva Amplify, the Viva app that corporate communicators use to plan campaigns and publish them to Outlook, Teams and SharePoint. According to the roadmap item, "GIFs of limited size will appear as animations in Outlook clients."

Microsoft Learn does not describe this feature yet, so everything here about its behaviour comes from the roadmap's description. The roadmap does not give the size limit, say which Outlook clients will play the animation or say what happens to a GIF over the limit. It also does not say whether the feature is on by default or whether an administrator can turn it off.

The roadmap item is **In development** with a target of **April CY2025**. That date passed more than a year ago, and the record has not changed since it was created on 5 March 2025. It lists the Worldwide (Standard Multi-Tenant) cloud, the Web platform and General Availability. Microsoft Learn has published nothing on this item at the time of writing (December 2026), and no Message Center post was supplied with this item.

## Why it matters

This change affects how Amplify emails look, not who can send them or what data they reach. Communicators decide whether to put a GIF in an email, so the main governance question is editorial: whether your organisation wants moving images in company-wide email, and what guidance communicators should follow. Animated content can distract readers or cause problems for some of them, so it helps to set house guidance before the first animated message goes out to the whole organisation.

Microsoft has not said what happens when the feature arrives. No source says that existing Amplify emails or publications will change. Because the size limit and the supported Outlook clients are not published, expect early questions about why a GIF stayed still for some recipients.

## Risk assessment

**Data exposure**
- No change described. A GIF is content the author adds to a publication, and campaigns stay private by default, as they do today. Where your organisation uses Amplify approvals, which run through the Approvals app in Teams, reviewers see the GIF before it is sent.

**Security & identity**
- No change described. The roadmap mentions no new sign-in, permission or sender identity.

**Autonomy & actions**
- No change. Nothing is generated or sent automatically. A communicator chooses each GIF.

**Change & support**
- Microsoft has not published which Outlook clients will play the animation or what the size limit is. The same email may therefore look different from one recipient to the next, which can lead to helpdesk tickets and requests to resend.
- Microsoft Learn documents no admin setting for this feature at the time of writing (December 2026). The only way to limit its use is through who can create campaigns and through editorial guidance.

## Cost and licensing

**Licence.** According to Set up Microsoft Viva Amplify, the Viva Amplify and Viva Amplify - Organizational data service plans are enabled for licensed users of Microsoft Viva, Microsoft Viva Employee Communities & Communications, Microsoft Viva for Faculty, Microsoft Viva with Glint add-on and Microsoft Viva with Glint add-on for Faculty. Animated GIFs in Amplify email are a capability of Amplify itself. Microsoft has published no licence or charge specific to them.

**Meter.** Microsoft has not published a meter or charge for this feature.

**Indirect costs.** Expect communications team time to write GIF guidance and to test sends to the Outlook clients your organisation uses.

**Not yet published.** The GIF size limit.

## Scope

- **Who uses it:** people who can create Amplify campaigns. By default that is everyone in the organisation, unless an administrator has limited campaign creation to selected people or security groups.
- **Who sees it:** recipients of Amplify emails in Outlook clients. The roadmap does not say which clients.
- **Licences:** users with the Viva Amplify service plans listed under Cost and licensing. Amplify is a web experience and is automatically enabled for users with the required licensing.
- **Prerequisites for Amplify:** campaigns are stored in the creator's OneDrive for Business and require an Exchange mailbox.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap lists it.
- **Platforms:** Web, as the roadmap lists it.
- **Admin role:** managing Amplify settings in the Microsoft 365 admin center requires the SharePoint admin role.

## Governance guidance

### Before rollout
- Check who can create Amplify campaigns under Manage campaign settings in the Microsoft 365 admin center, because they are the people who will be able to send animated GIFs.
- Agree house guidance with corporate communications on when animated GIFs are appropriate in organisation-wide email, and how often to use them.
- Watch Message center for a post about roadmap item 481157 that gives the GIF size limit, the supported Outlook clients and the default state.

### At rollout
- Send a test Amplify email with an animated GIF to a small test group that covers each Outlook client your organisation supports, and record which clients play the animation.
- Give the helpdesk a short note explaining that GIFs may stay still for some recipients and that this is not a delivery fault.

### After rollout
- Review Amplify approval requests from the first weeks to see whether communicators are following the GIF guidance, where campaigns use approvals.
- Check Set up Microsoft Viva Amplify again for any new admin setting or published size limit, and update this guidance if one appears.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether animated GIFs can be used in Viva Amplify email</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no switch for this feature at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can create Viva Amplify campaigns, and therefore send Amplify email</strong><br><small>Group</small><br><small class="controls__note">Requires the SharePoint admin role. Default is everyone in the organisation. Limits who can send Amplify email, not GIFs specifically.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Setup › Featured collections › Microsoft Viva › Viva Amplify › Setup and management › Manage campaign settings › Only selected people or security groups <a href="https://learn.microsoft.com/viva/amplify/set-up-viva-amplify" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that switches animated GIFs on or off in Amplify email at the time of writing (December 2026). The closest control is who can create campaigns. That decides who can send Amplify email at all, not whether those emails can contain GIFs. Changing who can create campaigns requires the SharePoint admin role. If you choose specific people or groups, Amplify creates a security group in Microsoft Entra that contains the selected users. Viva feature access management, the per-feature policy system for Viva apps, lists no Amplify module in its PowerShell documentation.

## Open questions

- What is the size limit for a GIF to play as an animation, and what happens to a larger one (a still image or the first frame)? Watch the Amplify setup page and Message center.
- Which Outlook clients play the animation: Outlook on the web, new Outlook for Windows, classic Outlook, Outlook mobile? The roadmap says only "Outlook clients".
- Will administrators get a setting to turn animated GIFs off for the organisation or for some campaigns?
- Has the feature shipped, given that the roadmap still lists it as In development with an April CY2025 target?

<!-- rationale
risk: Low. The roadmap describes a change to how images that communicators choose to put in Amplify emails are displayed in Outlook. The roadmap describes no new data access or permissions.
cost: Low. The feature sits inside Viva Amplify, which comes with the Viva licences on Microsoft's setup page. Microsoft publishes no separate charge for GIFs, so the only known cost is time spent on guidance and test sends.
impact: Low. Amplify communicators notice it when they add a GIF, and recipients notice it only in Amplify emails that include one. Microsoft has not said whether it is on by default.
-->

<!-- verifier-findings (2026-12-10, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] controls[1].governs and note; Scope; Governance guidance: Before rollout; Governance controls / applicability: Restricting who can create campaigns decides who can send Amplify emails at all, including emails with GIFs. | Found: Searched: 'Viva Amplify publish publication editor owner permissions Outlook'. Read Amplify setup, Roles in Viva Amplify and Request approvals; no source equates campaign-creation eligibility with sending rights. | Fix: Change controls[1].governs to 'Who can create Viva Amplify campaigns' and its note to 'Requires the SharePoint admin role. Default is everyone in the organisation. Restricts campaign creation, not GIFs specifically.' Remove the sentences saying this decides who can send Amplify email at all. In Scope, replace the Who uses it bullet with 'Who uses it: Amplify communicators preparing email publications.' End the first Before rollout bullet after 'Microsoft 365 admin center'. The setup page documents campaign creation only: https://learn.microsoft.com/viva/amplify/set-up-viva-amplify.
- [unsupported, blocker] Risk assessment: Change & support / applicability: The only ways to limit use of GIFs are campaign-creation restrictions and editorial guidance. | Found: Searched: 'Viva Amplify disable GIF animation administrator PowerShell Graph'; 'Outlook animated GIF images turn off animations email'. Read Amplify setup, roles and publication approvals. No source states this exhaustive claim about the available controls. | Fix: Remove 'The only way to limit its use is through who can create campaigns and through editorial guidance.' Keep the narrower, verified statement that Microsoft Learn documents no feature-specific Amplify GIF switch.
- [unsupported, major] Why it matters; Risk assessment: Data exposure and Autonomy & actions; rationale: risk / behaviour: The feature requires a communicator to choose and add each GIF. | Found: Searched: 'Viva Amplify animated GIFs email'; 'Viva Amplify animated GIF email Outlook size limit default disable setting licensing meter'. Read the roadmap and Amplify setup. They describe animated playback in authored emails, not the GIF insertion mechanism or a requirement to choose each GIF. | Fix: Remove assertions that a communicator must choose each GIF. In Why it matters, use 'Treat this as an editorial change when planning guidance for communicators.' In the risk rationale, use 'Low. The roadmap describes animated GIF playback in Amplify emails and describes no new data access or permissions.' Remove the GIF-insertion assertion from Data exposure and 'A communicator chooses each GIF' from Autonomy & actions.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: Nothing is generated or sent automatically by the feature. | Found: Searched: 'Viva Amplify animated GIFs email'. Read the roadmap, Amplify setup and Request approvals for Viva Amplify publications. None states this GIF-specific guarantee; the approvals page also documents an Automatically publish option for publications generally. | Fix: Replace 'No change. Nothing is generated or sent automatically.' with 'The roadmap describes no new autonomous action.' This states only what the record establishes and does not rule out Amplify's existing scheduled or automatic publication options.
- [unsupported, major] Governance guidance: At rollout / behaviour: A GIF staying still for a recipient is not a delivery fault. | Found: Searched: 'Viva Amplify animated GIFs email'; 'Viva Amplify animated GIF email Outlook size limit default disable setting licensing meter'. Read the roadmap and Amplify setup. Neither gives diagnostics establishing the cause of a non-animating GIF. | Fix: Replace the helpdesk bullet with 'Ask the helpdesk to record the affected Outlook client and GIF size when a delivered Amplify email contains a GIF that does not animate.'
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Data exposure; Governance guidance: After rollout / behaviour: Where publication approvals are used, reviewers can review the publication's content before it is sent. | Found: You want to request approval from your stakeholders prior to publishing these publications so they can review and catch any issues before the publication is released to its intended audience. | Fix: Add 'Request approvals for Viva Amplify publications' to sources at https://support.microsoft.com/en-us/topic/request-approvals-for-viva-amplify-publications-a5e16a61-caee-4701-9602-d10ec8ba45e5. This supports reviewing publication content; do not imply that the documentation verifies animated playback in the approval viewer. | Source: https://support.microsoft.com/en-us/topic/request-approvals-for-viva-amplify-publications-a5e16a61-caee-4701-9602-d10ec8ba45e5
- [contradicted, minor] Governance guidance: After rollout; controls / consistency: Every governance-checklist control has a corresponding controls-table row. | Found: After rollout: 'Review Amplify approval requests from the first weeks'. The controls table contains only the GIF-switch gap and the campaign-creation setting. | Fix: Remove the After rollout bullet beginning 'Review Amplify approval requests'. It asks the reader to check an approval control that has no table row; do not add a control row as part of this correction.
-->
