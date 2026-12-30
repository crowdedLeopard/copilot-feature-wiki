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
  - title: "Request approvals for Viva Amplify publications"
    url: "https://support.microsoft.com/en-us/topic/request-approvals-for-viva-amplify-publications-a5e16a61-caee-4701-9602-d10ec8ba45e5"
    kind: "docs"
videos: []
related: []
controls:
  - governs: "Whether animated GIFs can be used in Viva Amplify email"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no switch for this feature at the time of writing (December 2026)."
  - governs: "Who can create Viva Amplify campaigns"
    scope: "group"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Setup > Featured collections > Microsoft Viva > Viva Amplify > Setup and management > Manage campaign settings > Only selected people or security groups"
      docs: "https://learn.microsoft.com/viva/amplify/set-up-viva-amplify"
    api: null
    note: "Requires the SharePoint admin role. Default is everyone in the organisation. Restricts campaign creation, not GIFs specifically."
confidence: "low"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2025-03-05T23:30:41"
changes:
  - date: "2026-12-10"
    note: "New briefing on the planned support for animated GIFs in Viva Amplify email, which Microsoft Learn does not yet document."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 42 statements contradicted, 5 unconfirmed; taken offline until corrected"
  - date: "2026-12-10"
    note: "Corrected: the campaign-creation control now says only that it restricts campaign creation; removed unsupported claims about communicators choosing each GIF, automatic sending, the only ways to limit use and GIF delivery faults; added the Amplify approvals page."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 45 statements confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 49 statements confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 51 statements confirmed"
version: 2
verification:
  status: "verified"
  date: "2026-12-30"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 51
  confirmed: 51
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "7bf308bef4e3634d91f01809f060172a"
---

## What's changing

Microsoft plans to make animated GIFs play as animations in emails written in Viva Amplify, the Viva app that corporate communicators use to plan campaigns and publish them to Outlook, Teams and SharePoint. According to the roadmap item, "GIFs of limited size will appear as animations in Outlook clients."

Microsoft Learn does not describe this feature yet, so everything here about its behaviour comes from the roadmap's description. The roadmap does not give the size limit, say which Outlook clients will play the animation or say what happens to a GIF over the limit. It also does not say whether the feature is on by default or whether an administrator can turn it off.

The roadmap item is **In development** with a target of **April CY2025**. That date passed more than a year ago, and the record has not changed since it was created on 5 March 2025. It lists the Worldwide (Standard Multi-Tenant) cloud, the Web platform and General Availability. Microsoft Learn has published nothing on this item at the time of writing (December 2026), and no Message Center post was supplied with this item.

## Why it matters

This change affects how Amplify emails look, not who can send them or what data they reach. Treat this as an editorial change when planning guidance for communicators. Animated content can distract readers or cause problems for some of them, so it helps to set house guidance before the first animated message goes out to the whole organisation.

Microsoft has not said what happens when the feature arrives. No source says that existing Amplify emails or publications will change. Because the size limit and the supported Outlook clients are not published, expect early questions about why a GIF stayed still for some recipients.

## Risk assessment

**Data exposure**
- No change described. Campaigns stay private by default, as they do today. Where your organisation uses Amplify approvals, which run through the Approvals app in Teams, reviewers can review the publication's content before it is sent.

**Security & identity**
- No change described. The roadmap mentions no new sign-in, permission or sender identity.

**Autonomy & actions**
- The roadmap describes no new autonomous action.

**Change & support**
- Microsoft has not published which Outlook clients will play the animation or what the size limit is. The same email may therefore look different from one recipient to the next, which can lead to helpdesk tickets and requests to resend.
- Microsoft Learn documents no admin setting for this feature at the time of writing (December 2026).

## Cost and licensing

**Licence.** According to Set up Microsoft Viva Amplify, the Viva Amplify and Viva Amplify - Organizational data service plans are enabled for licensed users of Microsoft Viva, Microsoft Viva Employee Communities & Communications, Microsoft Viva for Faculty, Microsoft Viva with Glint add-on and Microsoft Viva with Glint add-on for Faculty. Animated GIFs in Amplify email are a capability of Amplify itself. Microsoft has published no licence or charge specific to them.

**Meter.** Microsoft has not published a meter or charge for this feature.

**Indirect costs.** Expect communications team time to write GIF guidance and to test sends to the Outlook clients your organisation uses.

**Not yet published.** The GIF size limit.

## Scope

- **Who uses it:** Amplify communicators preparing email publications.
- **Who sees it:** recipients of Amplify emails in Outlook clients. The roadmap does not say which clients.
- **Licences:** users with the Viva Amplify service plans listed under Cost and licensing. Amplify is a web experience and is automatically enabled for users with the required licensing.
- **Prerequisites for Amplify:** campaigns are stored in the creator's OneDrive for Business and require an Exchange mailbox.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap lists it.
- **Platforms:** Web, as the roadmap lists it.
- **Admin role:** managing Amplify settings in the Microsoft 365 admin center requires the SharePoint admin role.

## Governance guidance

### Before rollout
- Check who can create Amplify campaigns under Manage campaign settings in the Microsoft 365 admin center.
- Agree house guidance with corporate communications on when animated GIFs are appropriate in organisation-wide email, and how often to use them.
- Watch Message center for a post about roadmap item 481157 that gives the GIF size limit, the supported Outlook clients and the default state.

### At rollout
- Send a test Amplify email with an animated GIF to a small test group that covers each Outlook client your organisation supports, and record which clients play the animation.
- Ask the helpdesk to record the affected Outlook client and GIF size when a delivered Amplify email contains a GIF that does not animate.

### After rollout
- Check Set up Microsoft Viva Amplify again for any new admin setting or published size limit, and update this guidance if one appears.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether animated GIFs can be used in Viva Amplify email</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no switch for this feature at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Who can create Viva Amplify campaigns</strong><br><small>Group</small><br><small class="controls__note">Requires the SharePoint admin role. Default is everyone in the organisation. Restricts campaign creation, not GIFs specifically.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Setup › Featured collections › Microsoft Viva › Viva Amplify › Setup and management › Manage campaign settings › Only selected people or security groups <a href="https://learn.microsoft.com/viva/amplify/set-up-viva-amplify" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that switches animated GIFs on or off in Amplify email at the time of writing (December 2026). The closest control is who can create campaigns. Changing who can create campaigns requires the SharePoint admin role. If you choose specific people or groups, Amplify creates a security group in Microsoft Entra that contains the selected users. Viva feature access management, the per-feature policy system for Viva apps, lists no Amplify module in its PowerShell documentation.

## Open questions

- What is the size limit for a GIF to play as an animation, and what happens to a larger one (a still image or the first frame)? Watch the Amplify setup page and Message center.
- Which Outlook clients play the animation: Outlook on the web, new Outlook for Windows, classic Outlook, Outlook mobile? The roadmap says only "Outlook clients".
- Will administrators get a setting to turn animated GIFs off for the organisation or for some campaigns?
- Has the feature shipped, given that the roadmap still lists it as In development with an April CY2025 target?

<!-- rationale
risk: Low. The roadmap describes animated GIF playback in Amplify emails and describes no new data access or permissions.
cost: Low. The feature sits inside Viva Amplify, which comes with the Viva licences on Microsoft's setup page. Microsoft publishes no separate charge for GIFs, so the only known cost is time spent on guidance and test sends.
impact: Low. Amplify communicators notice it when they add a GIF, and recipients notice it only in Amplify emails that include one. Microsoft has not said whether it is on by default.
-->
